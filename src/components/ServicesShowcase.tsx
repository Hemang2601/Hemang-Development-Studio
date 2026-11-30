"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCircle2, ChevronDown, Layers } from "lucide-react";
import { SERVICES } from "@/data/services";
import { ServiceIcon } from "./ServiceIcon";
import { Reveal, TiltCard } from "./MotionPrimitives";

export function ServicesShowcase({ hideHeader = false }: { hideHeader?: boolean }) {
  const [expandedSlug, setExpandedSlug] = useState<string | null>(null);

  const featuredSlugs = ["custom-software-development", "saas-product-development"];
  const featuredServices = SERVICES.filter((s) => featuredSlugs.includes(s.slug));
  const coreServices = SERVICES.filter((s) => !featuredSlugs.includes(s.slug));

  return (
    <section className="border-t border-slate-200 bg-studio-tint py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {!hideHeader && (
          <Reveal className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-3xl text-left">
              <span className="inline-block rounded-full border border-slate-200 bg-white px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#0F2D6B]">
                Core Capabilities
              </span>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
                END-TO-END DIGITAL DEVELOPMENT SERVICES
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#475569]">
                Complete software, web, and design services to take your idea
                from planning to a fast, reliable live product.
              </p>
            </div>
            <Link
              href="/services"
              className="group inline-flex shrink-0 items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#0F172A] shadow-2xs transition-all hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
            >
              <span>Explore All Services</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </Reveal>
        )}

        {/* Asymmetric Top Flagship Duo */}
        <div
          className={`${hideHeader ? "mt-0" : "mt-12"} grid grid-cols-1 gap-6 lg:grid-cols-12`}
        >
          {featuredServices.map((service, idx) => (
            <Reveal
              key={service.slug}
              delay={idx * 0.08}
              className={idx === 0 ? "lg:col-span-7" : "lg:col-span-5"}
            >
              <TiltCard className="h-full">
                <article className="card-accent-border group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl p-7 text-left sm:p-8">
                  <div className="relative">
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#1D4ED8]">
                        <Layers className="h-3 w-3" />
                        <span>{idx === 0 ? "Core Software" : "Product Launch"}</span>
                      </span>
                      <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0F2D6B] to-[#1D4ED8] text-white shadow-sm transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3">
                        <ServiceIcon name={service.iconName} className="h-5 w-5" />
                      </span>
                    </div>

                    <h3 className="mt-5 text-2xl font-extrabold tracking-tight text-[#0F172A]">
                      {service.title}
                    </h3>
                    <p className="mt-1.5 text-sm font-semibold text-[#1D4ED8]">
                      {service.tagline}
                    </p>
                    <p className="prose-justify mt-3 text-sm leading-relaxed text-[#475569]">
                      {service.detailedOverview}
                    </p>

                    <div className="mt-5 grid grid-cols-1 gap-2 border-t border-slate-200 pt-4 sm:grid-cols-2">
                      {service.deliverables.slice(0, 4).map((deliv) => (
                        <div
                          key={deliv}
                          className="flex items-start gap-2 text-xs text-[#334155]"
                        >
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1D4ED8]" />
                          <span>{deliv}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="relative mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5">
                    <div className="flex flex-wrap gap-1.5">
                      {service.technologies.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-slate-200 bg-[#F8FAFC] px-2.5 py-1 text-[11px] font-semibold text-[#0F172A] transition-colors group-hover:border-blue-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-3">
                      <Link
                        href={`/services/${service.slug}`}
                        className="inline-flex items-center gap-1 text-xs font-bold text-[#1D4ED8] hover:underline"
                      >
                        <span>Learn More</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                      </Link>
                      <Link
                        href={`/contact?service=${encodeURIComponent(service.title)}`}
                        className="rounded-xl bg-[#0F172A] px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-[#1D4ED8]"
                      >
                        Inquire
                      </Link>
                    </div>
                  </div>
                </article>
              </TiltCard>
            </Reveal>
          ))}
        </div>

        {/* Remaining 8 Services in Symmetrical 4-Column Grid with Expandable Scope */}
        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {coreServices.map((service, idx) => {
            const isExpanded = expandedSlug === service.slug;
            return (
              <Reveal key={service.slug} delay={Math.min(idx * 0.04, 0.2)}>
                <article className="card-corporate group flex h-full flex-col rounded-2xl p-6 text-left">
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`flex h-11 w-11 items-center justify-center rounded-xl border transition-all duration-300 group-hover:scale-105 ${
                        idx % 2 === 0
                          ? "border-blue-200 bg-blue-50 text-[#1D4ED8] group-hover:bg-[#1D4ED8] group-hover:text-white"
                          : "border-sky-200 bg-sky-50 text-[#0284C7] group-hover:bg-[#0F2D6B] group-hover:text-white"
                      }`}
                    >
                      <ServiceIcon name={service.iconName} className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-[11px] font-bold text-[#64748B]">
                      {String(idx + 3).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg font-extrabold tracking-tight text-[#0F172A] transition-colors group-hover:text-[#1D4ED8]">
                    {service.title}
                  </h3>
                  <p className="prose-justify mt-2 text-xs leading-relaxed text-[#475569]">
                    {service.description}
                  </p>

                  <div className="mt-4 flex-1 border-t border-slate-100 pt-3.5">
                    <ul className="space-y-1.5">
                      {service.deliverables.slice(0, 2).map((deliv) => (
                        <li
                          key={deliv}
                          className="flex items-start gap-1.5 text-[11.5px] text-[#334155]"
                        >
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1D4ED8]" />
                          <span>{deliv}</span>
                        </li>
                      ))}
                    </ul>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.ul
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.22 }}
                          className="mt-1.5 space-y-1.5 overflow-hidden"
                        >
                          {service.deliverables.slice(2, 4).map((deliv) => (
                            <li
                              key={deliv}
                              className="flex items-start gap-1.5 text-[11.5px] text-[#334155]"
                            >
                              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0284C7]" />
                              <span>{deliv}</span>
                            </li>
                          ))}
                        </motion.ul>
                      )}
                    </AnimatePresence>

                    {service.deliverables.length > 2 && (
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedSlug(isExpanded ? null : service.slug)
                        }
                        className="mt-2 inline-flex items-center gap-1 text-[11px] font-bold text-[#475569] transition-colors hover:text-[#1D4ED8]"
                      >
                        <span>{isExpanded ? "Show Less" : "More Deliverables"}</span>
                        <ChevronDown
                          className={`h-3 w-3 transition-transform duration-200 ${
                            isExpanded ? "rotate-180 text-[#1D4ED8]" : ""
                          }`}
                        />
                      </button>
                    )}
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1">
                    {service.technologies.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-slate-200 bg-[#F8FAFC] px-2 py-0.5 text-[10px] font-semibold text-[#334155]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-2 border-t border-slate-100 pt-3.5">
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#1D4ED8] hover:underline"
                    >
                      <span>Learn More</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                    <Link
                      href={`/contact?service=${encodeURIComponent(service.title)}`}
                      className="rounded-lg border border-slate-200 bg-[#F8FAFC] px-2.5 py-1 text-[11px] font-bold text-[#0F172A] transition-colors hover:border-[#1D4ED8] hover:bg-blue-50 hover:text-[#1D4ED8]"
                    >
                      Inquire
                    </Link>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
