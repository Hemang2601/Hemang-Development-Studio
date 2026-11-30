import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  Lightbulb,
  ShieldCheck,
  Target,
} from "lucide-react";
import { ABOUT_CONTENT, COMPANY, PROCESS_STEPS, WHY_CHOOSE_HDS } from "@/data/company";
import { MaskReveal, Reveal } from "@/components/MotionPrimitives";
import { PillarIcon } from "@/components/ServiceIcon";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about HEMANG DEVELOPMENT STUDIO (HDS) — our mission, vision, core values, and how we design and build dependable websites and custom software.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: `About Us | ${COMPANY.name}`,
    description:
      "Meet HEMANG DEVELOPMENT STUDIO (HDS): our mission, values, engineering philosophy, and practical approach to building software.",
    url: "/about",
  },
};

export default function AboutPage() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || COMPANY.domain;
  const aboutSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: `About ${COMPANY.name}`,
    url: `${baseUrl}/about`,
    description: ABOUT_CONTENT.whoWeAre,
  };

  return (
    <>
      <JsonLd data={aboutSchema} />

      <section className="border-b border-slate-200 bg-pearl-radial py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "About Us", href: "/about" }]} />

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-5 text-left">
              <span className="inline-block rounded-full border border-slate-200 bg-white px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#0F2D6B]">
                About {COMPANY.shortName}
              </span>
              <h1 className="text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl">
                ENGINEERING DIGITAL PRODUCTS WITH CLARITY AND PURPOSE.
              </h1>
              <p className="prose-justify text-base leading-relaxed text-[#475569] sm:text-lg">
                {ABOUT_CONTENT.whoWeAre}
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#0F2D6B] to-[#1D4ED8] px-5 py-3 text-sm font-semibold text-white shadow-sm hover:shadow-md"
                >
                  <span>Discuss Your Project</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/portfolio"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#0F172A] hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
                >
                  <span>Explore Engineering Showcase</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <MaskReveal>
                <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-3 shadow-[0_20px_50px_-20px_rgba(15,23,42,0.12)]">
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#F8FAFC]">
                    <Image
                      src="/images/hds-innovation.jpg"
                      alt="HEMANG DEVELOPMENT STUDIO software workflow and system architecture visual"
                      fill
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover"
                      priority
                    />
                  </div>
                </div>
              </MaskReveal>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <Reveal className="card-corporate rounded-3xl p-8 text-left">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-blue-200 bg-blue-50 text-[#1D4ED8]">
                <Target className="h-6 w-6" />
              </span>
              <h2 className="mt-5 text-2xl font-extrabold text-[#0F172A]">
                Our Mission
              </h2>
              <p className="prose-justify mt-3 text-base leading-relaxed text-[#475569]">
                {ABOUT_CONTENT.mission}
              </p>
            </Reveal>

            <Reveal delay={0.08} className="card-corporate rounded-3xl p-8 text-left">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-sky-200 bg-sky-50 text-[#0284C7]">
                <Compass className="h-6 w-6" />
              </span>
              <h2 className="mt-5 text-2xl font-extrabold text-[#0F172A]">
                Our Vision
              </h2>
              <p className="prose-justify mt-3 text-base leading-relaxed text-[#475569]">
                {ABOUT_CONTENT.vision}
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-[#F8FAFC] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl text-left">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#1D4ED8]">
              Core Principles
            </span>
            <h2 className="mt-2 text-3xl font-extrabold text-[#0F172A]">
              Our Values
            </h2>
            <p className="prose-justify mt-3 text-base text-[#475569]">
              The everyday standards that guide our client conversations, system
              planning, and software delivery.
            </p>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ABOUT_CONTENT.values.map((val, idx) => (
              <Reveal key={val.title} delay={idx * 0.05}>
                <div className="card-corporate h-full rounded-2xl p-6 text-left">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-xs font-extrabold text-[#1D4ED8]">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-[#0F172A]">
                    {val.title}
                  </h3>
                  <p className="prose-justify mt-2 text-sm leading-relaxed text-[#475569]">
                    {val.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Studio Visual Workflow Strip (Unique to About Page) */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-slate-200 bg-[#F8FAFC] p-7 sm:p-9">
            <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#1D4ED8]">
                  How HDS Works With You
                </p>
                <h2 className="mt-1 text-2xl font-extrabold text-[#0F172A]">
                  Six Clear Steps From Idea to Launch
                </h2>
              </div>
              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1D4ED8] hover:underline"
              >
                <span>Explore Our Services</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
              {PROCESS_STEPS.map((step) => (
                <div
                  key={step.number}
                  className="rounded-2xl border border-slate-200 bg-white p-4 text-left"
                >
                  <span className="font-mono text-xs font-extrabold text-[#1D4ED8]">
                    {step.number}
                  </span>
                  <h3 className="mt-2 text-sm font-bold text-[#0F172A]">
                    {step.shortTitle}
                  </h3>
                  <p className="mt-1 text-[11px] leading-relaxed text-[#475569]">
                    {step.deliverable}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <Reveal className="rounded-3xl border border-slate-200 bg-white p-8 text-left shadow-xs">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-[#1D4ED8]">
                  <ShieldCheck className="h-5 w-5" />
                </span>
                <h2 className="text-2xl font-extrabold text-[#0F172A]">
                  Our Development Philosophy
                </h2>
              </div>
              <p className="prose-justify mt-4 text-base leading-relaxed text-[#475569]">
                {ABOUT_CONTENT.philosophy}
              </p>
              <ul className="mt-5 space-y-2.5 text-sm text-[#334155]">
                {[
                  "Clear input checks and safe error handling on every API",
                  "Clean, mobile-ready layouts tested across screen sizes",
                  "Organized Git version control and safe cloud launches",
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8]" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal
              delay={0.08}
              className="rounded-3xl border border-slate-200 bg-[#F8FAFC] p-8 text-left"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-50 text-[#0284C7]">
                  <Lightbulb className="h-5 w-5" />
                </span>
                <h2 className="text-2xl font-extrabold text-[#0F172A]">
                  Our Approach to Innovation
                </h2>
              </div>
              <p className="prose-justify mt-4 text-base leading-relaxed text-[#475569]">
                {ABOUT_CONTENT.innovation}
              </p>
              <ul className="mt-5 space-y-2.5 text-sm text-[#334155]">
                {[
                  "Fast page loads and search-friendly Next.js setup",
                  "Practical AI API features that save real team hours",
                  "Automated email and workflow updates without manual work",
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0284C7]" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-[#F8FAFC] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl text-left">
            <h2 className="text-3xl font-extrabold text-[#0F172A]">
              WHY BUSINESSES CHOOSE HEMANG DEVELOPMENT STUDIO.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_HDS.map((pillar) => (
              <div key={pillar.title} className="card-corporate rounded-2xl p-6 text-left">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-[#1D4ED8]">
                  <PillarIcon name={pillar.iconName} className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-base font-bold text-[#0F172A]">
                  {pillar.title}
                </h3>
                <p className="prose-justify mt-2 text-xs leading-relaxed text-[#475569]">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
