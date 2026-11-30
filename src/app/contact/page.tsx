import type { Metadata } from "next";
import { Suspense } from "react";
import { CheckCircle2, Mail, ShieldCheck } from "lucide-react";
import { COMPANY } from "@/data/company";
import { ContactForm } from "@/components/ContactForm";
import { ContactFormWithSearchParams } from "@/components/ContactFormWithSearchParams";
import { FaqAccordion } from "@/components/FaqAccordion";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact HEMANG DEVELOPMENT STUDIO (HDS) to discuss custom software, websites, web applications, SaaS products, or automation projects.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: `Contact | ${COMPANY.name}`,
    description:
      "Send your project brief to HEMANG DEVELOPMENT STUDIO or email lakhadiyehemang@gmail.com.",
    url: "/contact",
  },
};

export default function ContactPage() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || COMPANY.domain;
  const contactSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: `Contact ${COMPANY.name}`,
    url: `${baseUrl}/contact`,
    mainEntity: {
      "@type": "Organization",
      name: COMPANY.name,
      email: COMPANY.email,
    },
  };

  return (
    <>
      <JsonLd data={contactSchema} />

      <section className="border-b border-slate-200 bg-pearl-radial py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Contact", href: "/contact" }]} />

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5 space-y-6 text-left">
              <span className="inline-block rounded-full border border-slate-200 bg-white px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#0F2D6B]">
                Project Consultation
              </span>
              <h1 className="text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl lg:text-5xl">
                LET&apos;S DISCUSS YOUR NEXT BIG IDEA.
              </h1>
              <p className="prose-justify text-base leading-relaxed text-[#475569]">
                Tell us what you want to build. Whether you need a new SaaS
                platform, a custom business portal, or a modern company website,
                our team will reply with clear, practical next steps.
              </p>

              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs space-y-5">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                    Company
                  </p>
                  <p className="mt-1 text-lg font-extrabold text-[#0F172A]">
                    {COMPANY.name}
                  </p>
                  <p className="text-xs font-semibold text-[#1D4ED8]">
                    {COMPANY.tagline}
                  </p>
                </div>

                <div className="border-t border-slate-200 pt-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                    Direct Email
                  </p>
                  <a
                    href={`mailto:${COMPANY.email}`}
                    className="mt-1.5 inline-flex items-center gap-2 text-sm font-bold text-[#1D4ED8] hover:underline"
                  >
                    <Mail className="h-4 w-4" />
                    <span>{COMPANY.email}</span>
                  </a>
                </div>

                <div className="border-t border-slate-200 pt-4 space-y-2.5">
                  <p className="flex items-center gap-2 text-xs font-bold text-[#0F172A]">
                    <ShieldCheck className="h-4 w-4 text-[#1D4ED8]" />
                    <span>How Our Consultation Works</span>
                  </p>
                  {[
                    "We review your project goals and who will use the product",
                    "We suggest the right technology stack and database setup",
                    "We share clear project steps, timeline, and cost options",
                  ].map((step) => (
                    <p
                      key={step}
                      className="flex items-start gap-2 text-xs text-[#475569]"
                    >
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1D4ED8]" />
                      <span>{step}</span>
                    </p>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <Suspense fallback={<ContactForm />}>
                <ContactFormWithSearchParams />
              </Suspense>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <h2 className="text-3xl font-extrabold text-[#0F172A]">
              Frequently Asked Questions
            </h2>
            <p className="mt-2 text-sm text-[#475569]">
              Common questions before starting a software or web project with HDS.
            </p>
          </div>
          <FaqAccordion />
        </div>
      </section>
    </>
  );
}
