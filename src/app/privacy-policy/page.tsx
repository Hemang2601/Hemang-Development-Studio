import type { Metadata } from "next";
import { COMPANY } from "@/data/company";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy explaining how ${COMPANY.name} (${COMPANY.shortName}) collects and handles inquiry details.`,
  alternates: {
    canonical: "/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <section className="bg-[#F8FAFC] py-14 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Privacy Policy", href: "/privacy-policy" }]} />

        <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-xs sm:p-10 space-y-8">
          <div className="border-b border-slate-200 pb-6">
            <span className="text-xs font-bold uppercase tracking-widest text-[#1D4ED8]">
              Legal Information
            </span>
            <h1 className="mt-2 text-3xl font-extrabold text-[#0F172A] sm:text-4xl">
              Privacy Policy
            </h1>
            <p className="mt-2 text-sm text-[#64748B]">
              {COMPANY.name} ({COMPANY.shortName})
            </p>
          </div>

          <div className="space-y-6 text-sm leading-relaxed text-[#475569]">
            <section className="space-y-2">
              <h2 className="text-lg font-bold text-[#0F172A]">
                1. Information We Collect
              </h2>
              <p className="prose-justify">
                When you send a project inquiry through our website, we collect
                only the details you choose to share with us—such as your name,
                business email address, company name, service selection, budget
                range, and project description.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-[#0F172A]">
                2. How We Use Information
              </h2>
              <p className="prose-justify">
                We use your inquiry details strictly to read your project needs,
                reply to your questions, and prepare project proposals. We never
                sell, rent, or share your contact information with third-party
                marketers.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-[#0F172A]">
                3. Email Delivery &amp; Security
              </h2>
              <p className="prose-justify">
                Contact form messages are checked for valid formatting and sent
                securely through our email delivery service (Resend) to our
                official studio inbox. Standard server logs may keep basic
                request details to protect the site from spam and abuse.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-[#0F172A]">
                4. Data Requests &amp; Contact
              </h2>
              <p className="prose-justify">
                You can ask us to update or delete any inquiry information you
                have sent by emailing{" "}
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="font-semibold text-[#1D4ED8] hover:underline"
                >
                  {COMPANY.email}
                </a>
                .
              </p>
            </section>
          </div>
        </div>
      </div>
    </section>
  );
}
