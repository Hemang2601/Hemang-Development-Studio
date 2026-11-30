import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { TechnicalCapabilities } from "@/components/TechnicalCapabilities";
import { Reveal } from "@/components/MotionPrimitives";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { COMPANY } from "@/data/company";

export const metadata: Metadata = {
  title: "Technologies",
  description:
    "Explore the verified technology stack at HEMANG DEVELOPMENT STUDIO: React, Next.js, TypeScript, Tailwind CSS, Node.js, Express.js, REST APIs, MongoDB, MySQL, Git, GitHub, Postman, Figma, and Vercel.",
  alternates: {
    canonical: "/technologies",
  },
  openGraph: {
    title: `Technologies | ${COMPANY.name}`,
    description:
      "Frontend, Backend, Database, and Cloud tools used by HEMANG DEVELOPMENT STUDIO to deliver fast, reliable software.",
    url: "/technologies",
  },
};

export default function TechnologiesPage() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || COMPANY.domain;
  const techSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: `Technologies | ${COMPANY.name}`,
    url: `${baseUrl}/technologies`,
    description:
      "Verified frontend, backend, database, and development tools used by HEMANG DEVELOPMENT STUDIO.",
  };

  return (
    <>
      <JsonLd data={techSchema} />

      <section className="border-b border-slate-200 bg-pearl-radial py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Technologies", href: "/technologies" }]} />
          <div className="max-w-3xl space-y-4 text-left">
            <span className="inline-block rounded-full border border-slate-200 bg-white px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#0F2D6B]">
              Verified Capabilities
            </span>
            <h1 className="text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl">
              ENGINEERED WITH THE RIGHT TECHNOLOGY.
            </h1>
            <p className="prose-justify text-base leading-relaxed text-[#475569] sm:text-lg">
              We use only the technologies our engineering team delivers with
              confidence—giving your business clean, dependable software that
              stays easy to maintain and improve.
            </p>
          </div>
        </div>
      </section>

      <TechnicalCapabilities hideHeader />

      <section className="border-t border-slate-200 bg-[#F8FAFC] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {[
              {
                title: "Frontend Precision",
                desc: "React, Next.js, TypeScript, and Tailwind CSS deliver accessible interfaces, fast navigation, and strong SEO performance.",
                points: [
                  "App Router SSR & metadata optimization",
                  "Strict TypeScript contracts",
                  "Figma-to-Tailwind component fidelity",
                ],
              },
              {
                title: "Resilient API & Data Layer",
                desc: "Node.js, Express.js, REST APIs, MongoDB, and MySQL provide clean business logic separation and structured storage.",
                points: [
                  "Zod schema validation on endpoints",
                  "Relational (MySQL) or Document (MongoDB) fit",
                  "Verified with Postman test suites",
                ],
              },
              {
                title: "Disciplined Delivery Pipeline",
                desc: "Git, GitHub, and Vercel ensure safe version control, repeatable builds, and smooth production launches.",
                points: [
                  "Clean pull request & branch workflows",
                  "Preview environments before production",
                  "Automated build & TypeScript checks",
                ],
              },
            ].map((card, idx) => (
              <Reveal key={card.title} delay={idx * 0.06}>
                <div className="card-corporate h-full rounded-3xl p-7 text-left">
                  <h2 className="text-xl font-extrabold text-[#0F172A]">
                    {card.title}
                  </h2>
                  <p className="prose-justify mt-2.5 text-sm leading-relaxed text-[#475569]">
                    {card.desc}
                  </p>
                  <ul className="mt-5 space-y-2.5 border-t border-slate-200 pt-4">
                    {card.points.map((pt) => (
                      <li
                        key={pt}
                        className="flex items-start gap-2 text-xs text-[#334155]"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1D4ED8]" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#0F2D6B] to-[#1D4ED8] px-6 py-3.5 text-sm font-semibold text-white shadow-sm hover:shadow-md"
            >
              <span>Plan Your Architecture With HDS</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
