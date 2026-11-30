import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Mail, ShieldCheck } from "lucide-react";
import { StudioIntroOverlay } from "@/components/StudioIntroOverlay";
import { HeroSection } from "@/components/HeroSection";
import {
  LineReveal,
  MaskReveal,
  ParallaxBox,
  Reveal,
} from "@/components/MotionPrimitives";
import { ServicesShowcase } from "@/components/ServicesShowcase";
import { TechnicalCapabilities } from "@/components/TechnicalCapabilities";
import { ProcessTimeline } from "@/components/ProcessTimeline";
import { PortfolioSection } from "@/components/PortfolioSection";
import { FaqAccordion } from "@/components/FaqAccordion";
import { ContactForm } from "@/components/ContactForm";
import { MagneticLink } from "@/components/MagneticLink";
import { IndustryIcon, PillarIcon } from "@/components/ServiceIcon";
import { INDUSTRY_SOLUTIONS } from "@/data/solutions";
import { COMPANY, WHY_CHOOSE_HDS } from "@/data/company";

export default function HomePage() {
  return (
    <>
      {/* 4-Phase Digital Engineering Intro */}
      <StudioIntroOverlay />

      {/* 1. Signature Hero Section */}
      <HeroSection />

      {/* 2. Company Introduction */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-6 space-y-6 text-left">
              <span className="inline-block rounded-full border border-slate-200 bg-[#F8FAFC] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#0F2D6B]">
                About Our Studio
              </span>
              <h2 className="text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
                TECHNOLOGY THAT MOVES YOUR BUSINESS FORWARD.
              </h2>
              <p className="prose-justify text-base leading-relaxed text-[#475569]">
                At <strong className="font-bold text-[#0F172A]">{COMPANY.name}</strong>,
                we build fast, reliable, and easy-to-use software products
                designed around your business goals. Instead of forcing your
                team into generic templates, we pair clean design with strong
                full-stack engineering.
              </p>
              <p className="prose-justify text-base leading-relaxed text-[#475569]">
                From professional business websites to custom web apps and SaaS
                platforms, every project is built for clarity, clean code, and
                steady long-term growth.
              </p>

              {/* Verified Qualitative Studio Pillars */}
              <div className="grid grid-cols-1 gap-3.5 pt-2 sm:grid-cols-2">
                {[
                  {
                    title: "Built Around Your Goals",
                    desc: "Software shaped around your real daily workflow and team needs.",
                  },
                  {
                    title: "Complete Delivery",
                    desc: "One trusted studio from initial design to cloud launch.",
                  },
                  {
                    title: "Clean TypeScript Code",
                    desc: "Organized, safe code that is easy to maintain and expand.",
                  },
                  {
                    title: "Clear Communication",
                    desc: "Simple updates, clear milestones, and honest technical advice.",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4 transition-colors hover:border-[#1D4ED8]/40 hover:bg-white"
                  >
                    <div className="flex items-center gap-2 text-sm font-bold text-[#0F172A]">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1D4ED8]" />
                      <span>{item.title}</span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <Link
                  href="/about"
                  className="group inline-flex items-center gap-2 text-sm font-bold text-[#1D4ED8] hover:underline"
                >
                  <span>Discover Our Philosophy &amp; Mission</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-6">
              <ParallaxBox offset={10}>
                <MaskReveal>
                  <div className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-[#F8FAFC] p-3 shadow-[0_24px_60px_-20px_rgba(15,23,42,0.12)]">
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-white">
                      <Image
                        src="/images/hds-architecture.jpg"
                        alt="Modular software architecture illustration for HEMANG DEVELOPMENT STUDIO"
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        priority
                      />
                    </div>
                    <LineReveal className="mt-3" />
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3">
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-[#1D4ED8]">
                          <ShieldCheck className="h-4 w-4" />
                        </span>
                        <div className="text-left">
                          <p className="text-xs font-bold text-[#0F172A]">
                            Clear Engineering Delivery
                          </p>
                          <p className="text-[11px] text-[#475569]">
                            UI/UX Design · Full-Stack Build · Cloud Launch
                          </p>
                        </div>
                      </div>
                      <Link
                        href="/contact"
                        className="text-xs font-bold text-[#1D4ED8] hover:underline"
                      >
                        Start Planning →
                      </Link>
                    </div>
                  </div>
                </MaskReveal>
              </ParallaxBox>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. End-to-End Digital Development Services (Asymmetric Showcase) */}
      <ServicesShowcase />

      {/* 4. Industry Solutions */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-3xl text-left">
              <span className="inline-block rounded-full border border-slate-200 bg-[#F8FAFC] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#0F2D6B]">
                Industry Verticals
              </span>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
                TECHNOLOGY SOLUTIONS FOR EVERY BUSINESS.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#475569]">
                Domain-aware digital architectures crafted to address real
                workflows across healthcare, education, commerce, finance, and
                high-growth startups.
              </p>
            </div>
            <Link
              href="/solutions"
              className="group inline-flex shrink-0 items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#0F172A] shadow-2xs transition-all hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
            >
              <span>View Industry Solutions</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {INDUSTRY_SOLUTIONS.map((item, idx) => (
              <Reveal key={item.id} delay={Math.min(idx * 0.04, 0.2)}>
                <div className="card-corporate group flex h-full flex-col rounded-2xl p-6 text-left">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-200 bg-blue-50 text-[#1D4ED8] transition-transform duration-200 group-hover:scale-105">
                    <IndustryIcon name={item.iconName} className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-[#0F172A] group-hover:text-[#1D4ED8] transition-colors">
                    {item.industry}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-[#1D4ED8]">
                    {item.headline}
                  </p>
                  <p className="mt-2.5 flex-1 text-xs leading-relaxed text-[#475569]">
                    {item.description}
                  </p>
                  <div className="mt-4 border-t border-slate-200 pt-3">
                    <Link
                      href={`/solutions#${item.id}`}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#0F172A] hover:text-[#1D4ED8]"
                    >
                      <span>Explore Capabilities</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Technical Capabilities Showcase */}
      <div className="border-t border-slate-200">
        <TechnicalCapabilities />
      </div>

      {/* 6. Six-Step Process Timeline */}
      <ProcessTimeline />

      {/* 7. Portfolio Showcase */}
      <PortfolioSection />

      {/* 8. Why Businesses Choose HDS */}
      <section className="border-t border-slate-200 bg-studio-tint py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-3xl text-center">
            <span className="inline-block rounded-full border border-slate-200 bg-white px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#0F2D6B]">
              The HDS Advantage
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
              WHY BUSINESSES CHOOSE HEMANG DEVELOPMENT STUDIO.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#475569]">
              We combine engineering discipline, modern design standards, and
              clear communication to deliver software clients can rely on.
            </p>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_HDS.map((pillar, idx) => (
              <Reveal key={pillar.title} delay={Math.min(idx * 0.04, 0.2)}>
                <div className="card-corporate group flex h-full flex-col rounded-2xl p-6 text-left">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-200 bg-blue-50 text-[#1D4ED8] transition-all duration-200 group-hover:scale-105 group-hover:bg-[#1D4ED8] group-hover:text-white">
                    <PillarIcon name={pillar.iconName} className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-base font-bold text-[#0F172A]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#475569]">
                    {pillar.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Executive Corporate CTA Banner */}
          <Reveal delay={0.1} className="mt-12">
            <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-slate-200 bg-gradient-to-r from-white via-[#F8FAFC] to-blue-50/70 p-7 shadow-sm sm:flex-row sm:items-center sm:p-8">
              <div className="text-left">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1D4ED8]">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>Built Around Your Business Goals</span>
                </div>
                <h3 className="mt-1.5 text-xl font-extrabold text-[#0F172A] sm:text-2xl">
                  Ready to modernize your product or launch a custom platform?
                </h3>
                <p className="mt-1 text-sm text-[#475569]">
                  Partner directly with HEMANG DEVELOPMENT STUDIO from blueprint
                  to cloud launch.
                </p>
              </div>
              <MagneticLink
                href="/contact"
                className="group inline-flex shrink-0 items-center gap-2 rounded-xl bg-gradient-to-r from-[#0F2D6B] to-[#1D4ED8] px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-blue-900/20 hover:shadow-lg"
              >
                <span>Start a Project</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </MagneticLink>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 9. FAQ Accordion */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center">
            <span className="inline-block rounded-full border border-slate-200 bg-[#F8FAFC] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#0F2D6B]">
              Frequently Asked Questions
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
              ANSWERS TO COMMON QUESTIONS.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#475569]">
              Clear details on our engineering services, development workflow,
              technology stack, and ongoing support.
            </p>
          </Reveal>

          <div className="mt-10">
            <FaqAccordion />
          </div>
        </div>
      </section>

      {/* 10. Contact & Project Inquiry Section */}
      <section className="border-t border-slate-200 bg-pearl-radial py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            <Reveal className="lg:col-span-5 space-y-6 text-left">
              <span className="inline-block rounded-full border border-slate-200 bg-white px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#0F2D6B]">
                Start Your Project
              </span>
              <h2 className="text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
                LET&apos;S DISCUSS YOUR NEXT BIG IDEA.
              </h2>
              <p className="prose-justify text-base leading-relaxed text-[#475569]">
                Share your goals, timeline, and product vision. Whether you are
                launching a new SaaS platform, updating a company website, or
                building custom internal software, HDS is ready to help you move
                forward with a clear plan.
              </p>

              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                    Studio
                  </p>
                  <p className="mt-1 text-base font-extrabold text-[#0F172A]">
                    {COMPANY.name}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-[#1D4ED8]">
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

                <div className="border-t border-slate-200 pt-4 space-y-2 text-xs text-[#475569]">
                  <p className="font-bold text-[#0F172A]">What happens next?</p>
                  <p>1. We review your project brief and technical scope.</p>
                  <p>2. We align on architecture, timeline, and deliverables.</p>
                  <p>3. You receive a clear, actionable engagement proposal.</p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-7">
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
