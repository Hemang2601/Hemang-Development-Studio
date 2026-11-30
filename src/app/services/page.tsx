import type { Metadata } from "next";
import { ServicesShowcase } from "@/components/ServicesShowcase";
import { ProcessTimeline } from "@/components/ProcessTimeline";
import { FaqAccordion } from "@/components/FaqAccordion";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { COMPANY } from "@/data/company";
import { SERVICES } from "@/data/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore software and web development services at HEMANG DEVELOPMENT STUDIO: Custom Software, Websites, Web & Mobile Apps, SaaS, UI/UX, E-Commerce, APIs, and Business Automation.",
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: `Services | ${COMPANY.name}`,
    description:
      "End-to-end digital development services from planning and UI/UX design to full-stack engineering and Vercel launch.",
    url: "/services",
  },
};

export default function ServicesPage() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || COMPANY.domain;
  const servicesListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${COMPANY.name} Services`,
    url: `${baseUrl}/services`,
    itemListElement: SERVICES.map((service, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: service.title,
      url: `${baseUrl}/services/${service.slug}`,
    })),
  };

  return (
    <>
      <JsonLd data={servicesListSchema} />

      <section className="border-b border-slate-200 bg-pearl-radial py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Services", href: "/services" }]} />
          <div className="max-w-3xl space-y-4 text-left">
            <span className="inline-block rounded-full border border-slate-200 bg-white px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#0F2D6B]">
              Studio Capabilities
            </span>
            <h1 className="text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl">
              END-TO-END DIGITAL DEVELOPMENT SERVICES
            </h1>
            <p className="prose-justify text-base leading-relaxed text-[#475569] sm:text-lg">
              From early planning and Figma design to full-stack TypeScript
              development and cloud launch, we build reliable software shaped
              around your business needs.
            </p>
          </div>
        </div>
      </section>

      <ServicesShowcase hideHeader />

      <ProcessTimeline />

      <section className="bg-white py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <h2 className="text-3xl font-extrabold text-[#0F172A]">
              Service Questions &amp; Answers
            </h2>
          </div>
          <FaqAccordion />
        </div>
      </section>
    </>
  );
}
