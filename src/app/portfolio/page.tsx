import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PortfolioSection } from "@/components/PortfolioSection";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { COMPANY } from "@/data/company";
import { PORTFOLIO_PROJECTS } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Explore software applications, SaaS platforms, web development, and custom business solutions engineered by HEMANG DEVELOPMENT STUDIO, including TrustDoc.",
  alternates: {
    canonical: "/portfolio",
  },
  openGraph: {
    title: `Portfolio | ${COMPANY.name}`,
    description:
      "Browse HDS software showcases across Web Development, Software Applications, SaaS Platforms, and Custom Business Solutions.",
    url: "/portfolio",
  },
};

export default function PortfolioPage() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || COMPANY.domain;
  const portfolioSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `Portfolio | ${COMPANY.name}`,
    url: `${baseUrl}/portfolio`,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: PORTFOLIO_PROJECTS.map((p, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: p.title,
        url: `${baseUrl}/portfolio/${p.slug}`,
      })),
    },
  };

  return (
    <>
      <JsonLd data={portfolioSchema} />

      <section className="border-b border-slate-200 bg-pearl-radial py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Portfolio", href: "/portfolio" }]} />
          <div className="max-w-3xl space-y-4 text-left">
            <span className="inline-block rounded-full border border-slate-200 bg-white px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#0F2D6B]">
              Project Gallery
            </span>
            <h1 className="text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl">
              OUR WORK. OUR ENGINEERING.
            </h1>
            <p className="prose-justify text-base leading-relaxed text-[#475569] sm:text-lg">
              Filter our engineering showcases across Web Development, Software
              Applications, SaaS Platforms, Business Solutions, and Custom
              Applications—featuring TrustDoc and HDS studio platforms.
            </p>
          </div>
        </div>
      </section>

      <PortfolioSection hideHeader />

      <section className="border-t border-slate-200 bg-[#F8FAFC] py-16">
        <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div className="text-left">
            <h2 className="text-2xl font-extrabold text-[#0F172A]">
              Want to build a custom platform for your business?
            </h2>
            <p className="mt-1 text-sm text-[#475569]">
              Let&apos;s turn your idea into a clean, dependable digital product.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-gradient-to-r from-[#0F2D6B] to-[#1D4ED8] px-6 py-3.5 text-sm font-semibold text-white shadow-sm hover:shadow-md"
          >
            <span>Discuss Your Project</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
