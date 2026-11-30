import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Cpu, Database, Layout } from "lucide-react";
import { INDUSTRY_SOLUTIONS } from "@/data/solutions";
import { COMPANY } from "@/data/company";
import { IndustryIcon } from "@/components/ServiceIcon";
import { Reveal } from "@/components/MotionPrimitives";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "Industry-specific software, web, and automation solutions for Healthcare, Education, E-Commerce, Finance, Real Estate, Manufacturing, Startups, and Small Businesses.",
  alternates: {
    canonical: "/solutions",
  },
  openGraph: {
    title: `Solutions | ${COMPANY.name}`,
    description:
      "Practical software and web solutions built for healthcare, education, commerce, finance, real estate, manufacturing, startups, and SMBs.",
    url: "/solutions",
  },
};

export default function SolutionsPage() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || COMPANY.domain;
  const solutionsSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: `Industry Solutions | ${COMPANY.name}`,
    url: `${baseUrl}/solutions`,
    description:
      "Tailored software and web engineering blueprints across 8 business sectors.",
  };

  return (
    <>
      <JsonLd data={solutionsSchema} />

      <section className="border-b border-slate-200 bg-pearl-radial py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Solutions", href: "/solutions" }]} />
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-4 text-left">
              <span className="inline-block rounded-full border border-slate-200 bg-white px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#0F2D6B]">
                Industry Focus
              </span>
              <h1 className="text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl">
                TECHNOLOGY SOLUTIONS FOR EVERY BUSINESS.
              </h1>
              <p className="prose-justify text-base leading-relaxed text-[#475569] sm:text-lg">
                Every industry has its own daily workflow, data rules, and user
                needs. We design clean, dependable software systems that fit how
                your sector actually works.
              </p>
            </div>

            {/* Unique Solutions Architecture Callout */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
                <p className="text-xs font-bold uppercase tracking-wider text-[#1D4ED8]">
                  How Every HDS Solution Is Built
                </p>
                <div className="space-y-3">
                  {[
                    {
                      icon: Layout,
                      title: "Easy User Portals",
                      desc: "Clear screens built in React and Next.js for customers and staff.",
                    },
                    {
                      icon: Cpu,
                      title: "Reliable Workflow APIs",
                      desc: "Safe Node.js and Express.js endpoints for forms, roles, and approvals.",
                    },
                    {
                      icon: Database,
                      title: "Organized Data Storage",
                      desc: "MongoDB or MySQL databases structured for speed and accuracy.",
                    },
                  ].map((layer) => {
                    const Icon = layer.icon;
                    return (
                      <div
                        key={layer.title}
                        className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-3.5"
                      >
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#1D4ED8]">
                          <Icon className="h-4 w-4" />
                        </span>
                        <div>
                          <p className="text-xs font-bold text-[#0F172A]">
                            {layer.title}
                          </p>
                          <p className="text-[11px] text-[#475569]">{layer.desc}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
            {INDUSTRY_SOLUTIONS.map((item, idx) => (
              <Reveal key={item.id} delay={Math.min(idx * 0.04, 0.2)}>
                <article
                  id={item.id}
                  className="card-corporate flex h-full flex-col rounded-3xl p-7 text-left scroll-mt-24"
                >
                  <div className="flex items-start gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-blue-200 bg-blue-50 text-[#1D4ED8]">
                      <IndustryIcon name={item.iconName} className="h-5 w-5" />
                    </span>
                    <div>
                      <h2 className="text-xl font-extrabold text-[#0F172A]">
                        {item.industry}
                      </h2>
                      <p className="mt-0.5 text-sm font-semibold text-[#1D4ED8]">
                        {item.headline}
                      </p>
                    </div>
                  </div>

                  <p className="prose-justify mt-4 text-sm leading-relaxed text-[#475569]">
                    {item.description}
                  </p>

                  <div className="mt-5 border-t border-slate-200 pt-4">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                      Solution Capabilities
                    </p>
                    <ul className="mt-2.5 space-y-2">
                      {item.capabilities.map((cap) => (
                        <li
                          key={cap}
                          className="flex items-start gap-2 text-xs text-[#334155]"
                        >
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1D4ED8]" />
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {item.recommendedServices.map((srv) => (
                      <span
                        key={srv}
                        className="rounded-lg border border-slate-200 bg-[#F8FAFC] px-2.5 py-1 text-[11px] font-semibold text-[#334155]"
                      >
                        {srv}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 border-t border-slate-200 pt-4">
                    <Link
                      href={`/contact?service=${encodeURIComponent(
                        item.recommendedServices[0] || "Custom Software Development"
                      )}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1D4ED8] hover:underline"
                    >
                      <span>Discuss a {item.industry} Solution</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
