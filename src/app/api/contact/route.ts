import { NextResponse } from "next/server";
import { Resend } from "resend";
import { contactSchema } from "@/lib/contact-schema";
import { COMPANY } from "@/data/company";

const RATE_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS_PER_WINDOW = 5;
const requestLog = new Map<string, number[]>();

function isRateLimited(ip: string): { limited: boolean; retryAfterSeconds: number } {
  const now = Date.now();
  const timestamps = (requestLog.get(ip) ?? []).filter(
    (t) => now - t < RATE_WINDOW_MS
  );

  if (timestamps.length >= MAX_REQUESTS_PER_WINDOW) {
    const oldest = timestamps[0] ?? now;
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((RATE_WINDOW_MS - (now - oldest)) / 1000)
    );
    requestLog.set(ip, timestamps);
    return { limited: true, retryAfterSeconds };
  }

  timestamps.push(now);
  requestLog.set(ip, timestamps);

  // Prevent unbounded growth in long-lived server processes
  if (requestLog.size > 1000) {
    for (const [key, times] of requestLog.entries()) {
      const valid = times.filter((t) => now - t < RATE_WINDOW_MS);
      if (valid.length === 0) requestLog.delete(key);
      else requestLog.set(key, valid);
    }
  }

  return { limited: false, retryAfterSeconds: 0 };
}

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  try {
    const clientIp = getClientIp(request);
    const rateCheck = isRateLimited(clientIp);
    if (rateCheck.limited) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Too many inquiry attempts in a short time. Please wait a few minutes or email us directly.",
        },
        {
          status: 429,
          headers: { "Retry-After": String(rateCheck.retryAfterSeconds) },
        }
      );
    }

    const body = await request.json().catch(() => null);
    if (!body) {
      return NextResponse.json(
        { ok: false, error: "Invalid request payload." },
        { status: 400 }
      );
    }

    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error:
            parsed.error.issues[0]?.message ||
            "Please check all required inquiry fields.",
        },
        { status: 400 }
      );
    }

    // Silent drop if automated bot filled the hidden honeypot field
    if (parsed.data.website && parsed.data.website.trim().length > 0) {
      return NextResponse.json({
        ok: true,
        message: "Thank you for your inquiry.",
      });
    }

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        {
          ok: false,
          code: "EMAIL_NOT_CONFIGURED",
          error:
            "Email delivery service is not configured yet (missing RESEND_API_KEY). Please reach out directly via email below.",
        },
        { status: 503 }
      );
    }

    const { name, email, company, service, budget, description } = parsed.data;
    const resend = new Resend(apiKey);

    const toEmail = process.env.CONTACT_TO_EMAIL || COMPANY.email;
    const fromEmail =
      process.env.RESEND_FROM_EMAIL ||
      "HDS Website Inquiries <onboarding@resend.dev>";

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeCompany = escapeHtml(company);
    const safeService = escapeHtml(service);
    const safeBudget = escapeHtml(budget);
    const safeDescription = escapeHtml(description).replace(/\n/g, "<br />");

    const { data, error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: email,
      subject: `[HDS Inquiry] ${service} — ${company}`,
      html: `
        <div style="font-family: Arial, sans-serif; color: #0f172a; max-width: 640px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden;">
          <div style="background: linear-gradient(90deg, #0f2d6b, #1d4ed8); padding: 20px 24px; color: #ffffff;">
            <p style="margin: 0; font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase; opacity: 0.9;">HEMANG DEVELOPMENT STUDIO</p>
            <h1 style="margin: 6px 0 0; font-size: 20px;">New Project Inquiry</h1>
          </div>
          <div style="padding: 24px; background: #ffffff;">
            <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
              <tr>
                <td style="padding: 8px 0; color: #64748b; width: 140px;"><strong>Name</strong></td>
                <td style="padding: 8px 0; color: #0f172a;">${safeName}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #64748b;"><strong>Business Email</strong></td>
                <td style="padding: 8px 0; color: #0f172a;"><a href="mailto:${safeEmail}">${safeEmail}</a></td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #64748b;"><strong>Company</strong></td>
                <td style="padding: 8px 0; color: #0f172a;">${safeCompany}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #64748b;"><strong>Service Required</strong></td>
                <td style="padding: 8px 0; color: #1d4ed8; font-weight: bold;">${safeService}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #64748b;"><strong>Estimated Budget</strong></td>
                <td style="padding: 8px 0; color: #0f172a;">${safeBudget}</td>
              </tr>
            </table>
            <div style="margin-top: 20px; padding: 16px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px;">
              <p style="margin: 0 0 8px; font-size: 12px; text-transform: uppercase; letter-spacing: 0.08em; color: #475569;"><strong>Project Description</strong></p>
              <p style="margin: 0; font-size: 14px; line-height: 1.6; color: #0f172a;">${safeDescription}</p>
            </div>
          </div>
        </div>
      `,
      text: [
        "HEMANG DEVELOPMENT STUDIO — New Project Inquiry",
        `Name: ${name}`,
        `Business Email: ${email}`,
        `Company: ${company}`,
        `Service Required: ${service}`,
        `Budget: ${budget}`,
        "",
        "Project Description:",
        description,
      ].join("\n"),
    });

    if (error) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Unable to deliver your message through the email service right now. Please email us directly below.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        id: data?.id ?? null,
        message:
          "Thank you for reaching out. Your project brief has been delivered to HEMANG DEVELOPMENT STUDIO.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: "Unexpected server error while processing your inquiry.",
      },
      { status: 500 }
    );
  }
}
