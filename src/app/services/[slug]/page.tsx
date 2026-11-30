import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, Layers } from "lucide-react";
import { SERVICES } from "@/data/services";
import { COMPANY } from "@/data/company";
import { ServiceIcon } from "@/components/ServiceIcon";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";

export function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) return { title: "Service Not Found" };
  return {
    title: service.title,
    description: service.description,
    alternates: {
      canonical: `/services/${service.slug}`,
    },
    openGraph: {
      title: `${service.title} | ${COMPANY.name}`,
      description: service.description,
      url: `/services/${service.slug}`,
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || COMPANY.domain;
  const relatedServices = SERVICES.filter((s) => s.slug !== service.slug).slice(0, 3);

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.detailedOverview,
    url: `${baseUrl}/services/${service.slug}`,
    provider: {
      "@type": "Organization",
      name: COMPANY.name,
      email: COMPANY.email,
      url: baseUrl,
    },
    serviceType: service.title,
  };

  return (
    <>
      <JsonLd data={serviceSchema} />

      <section className="border-b border-slate-200 bg-pearl-radial py-14 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "Services", href: "/services" },
              { label: service.shortTitle, href: `/services/${service.slug}` },
            ]}
          />

          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1D4ED8] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Services
          </Link>

          <div className="mt-6 flex flex-col gap-6 sm:flex-row sm:items-start">
            <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0F2D6B] to-[#1D4ED8] text-white shadow-md shadow-blue-900/20">
              <ServiceIcon name={service.iconName} className="h-7 w-7" />
            </span>
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
                {service.title}
              </h1>
              <p className="mt-2 text-lg font-medium text-[#1D4ED8]">
                {service.tagline}
              </p>
              <p className="prose-justify mt-4 max-w-3xl text-base leading-relaxed text-[#475569]">
                {service.detailedOverview}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {/* Deliverables */}
            <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-xs">
              <h2 className="text-xl font-extrabold text-[#0F172A]">
                Key Deliverables
              </h2>
              <p className="mt-1 text-xs text-[#64748B]">
                Clear outputs and engineering work included in this service.
              </p>
              <ul className="mt-5 space-y-3">
                {service.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-[#334155]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Business Outcomes */}
            <div className="rounded-3xl border border-slate-200 bg-[#F8FAFC] p-7">
              <h2 className="text-xl font-extrabold text-[#0F172A]">
                Business Outcomes
              </h2>
              <p className="mt-1 text-xs text-[#64748B]">
                Practical value this service brings to your organization.
              </p>
              <ul className="mt-5 space-y-3">
                {service.businessOutcomes.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-[#334155]"
                  >
                    <Layers className="mt-0.5 h-4 w-4 shrink-0 text-[#0284C7]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 border-t border-slate-200 pt-5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                  Technologies Used
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {service.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-[#0F172A]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Service Inquiry Banner */}
          <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-3xl border border-slate-200 bg-gradient-to-r from-[#F8FAFC] via-white to-blue-50/70 p-8 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-xl font-extrabold text-[#0F172A]">
                Ready to discuss {service.title}?
              </h2>
              <p className="mt-1 text-sm text-[#475569]">
                Share your project goals and receive a clear technical plan.
              </p>
            </div>
            <Link
              href={`/contact?service=${encodeURIComponent(service.title)}`}
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-gradient-to-r from-[#0F2D6B] to-[#1D4ED8] px-6 py-3.5 text-sm font-semibold text-white shadow-sm hover:shadow-md"
            >
              <span>Inquire About This Service</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Related Services Internal Links */}
          <div className="mt-14 border-t border-slate-200 pt-10">
            <h2 className="text-lg font-extrabold text-[#0F172A]">
              Explore Related Services
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {relatedServices.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/services/${rel.slug}`}
                  className="card-corporate group rounded-2xl p-5 text-left"
                >
                  <p className="text-sm font-bold text-[#0F172A] group-hover:text-[#1D4ED8]">
                    {rel.title}
                  </p>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#475569]">
                    {rel.description}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
