"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Eye, Layers } from "lucide-react";
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_PROJECTS,
  type PortfolioCategory,
} from "@/data/portfolio";
import { ProjectMockup } from "./ProjectMockup";
import { TechLogo } from "./TechLogo";
import { MaskReveal } from "./MotionPrimitives";

export function PortfolioSection({
  limit,
  hideHeader = false,
}: {
  limit?: number;
  hideHeader?: boolean;
}) {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>("All");

  const filtered =
    activeCategory === "All"
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === activeCategory);

  const visibleProjects = limit ? filtered.slice(0, limit) : filtered;

  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {!hideHeader && (
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl text-left">
              <span className="inline-block rounded-full border border-slate-200 bg-[#F8FAFC] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#0F2D6B]">
                Engineering Showcase
              </span>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
                OUR WORK. OUR ENGINEERING.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#475569]">
                Explore HDS product showcases and software architectures—built
                to demonstrate clean interface craft, structured workflows, and
                dependable full-stack engineering.
              </p>
            </div>

            {limit && (
              <Link
                href="/portfolio"
                className="group inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#0F172A] shadow-2xs transition-all hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
              >
                <span>View Full Portfolio</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            )}
          </div>
        )}

        {/* Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className={`${hideHeader ? "mt-0" : "mt-8"} flex flex-wrap gap-2`}
        >
          {PORTFOLIO_CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`rounded-xl px-4 py-2 text-xs font-bold transition-all ${
                  active
                    ? "bg-gradient-to-r from-[#0F2D6B] to-[#1D4ED8] text-white shadow-sm shadow-blue-900/20"
                    : "border border-slate-200 bg-[#F8FAFC] text-[#475569] hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Project Cards */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {visibleProjects.map((project, idx) => {
            const isSpotlight = idx === 0 && activeCategory === "All";
            return (
              <motion.article
                key={project.slug}
                initial={{ opacity: 0.78, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.24, delay: idx * 0.03 }}
                className={`card-corporate group flex flex-col overflow-hidden rounded-3xl p-5 sm:p-6 ${
                  isSpotlight ? "lg:col-span-2" : ""
                }`}
              >
                <div
                  className={`grid grid-cols-1 gap-6 ${
                    isSpotlight ? "lg:grid-cols-12 lg:items-center" : ""
                  }`}
                >
                  <div className={`relative ${isSpotlight ? "lg:col-span-7" : ""}`}>
                    <MaskReveal>
                      <ProjectMockup type={project.mockupType} large={isSpotlight} />
                    </MaskReveal>
                    <Link
                      href={`/portfolio/${project.slug}`}
                      aria-label={`Inspect ${project.title}`}
                      className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white/95 px-3 py-1.5 text-[11px] font-bold text-[#0F172A] opacity-0 shadow-md backdrop-blur-sm transition-all duration-200 group-hover:opacity-100 hover:text-[#1D4ED8]"
                    >
                      <Eye className="h-3.5 w-3.5 text-[#1D4ED8]" />
                      <span>View Case Study</span>
                    </Link>
                  </div>

                  <div
                    className={`flex flex-col justify-between text-left ${
                      isSpotlight ? "lg:col-span-5" : ""
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-[11px] font-bold text-[#1D4ED8]">
                          <Layers className="h-3 w-3" />
                          <span>{project.category}</span>
                        </span>
                        <span className="rounded-full border border-slate-200 bg-[#F8FAFC] px-2.5 py-1 text-[10px] font-semibold text-[#475569]">
                          {project.badge}
                        </span>
                      </div>

                      <h3 className="mt-4 text-2xl font-extrabold tracking-tight text-[#0F172A] group-hover:text-[#1D4ED8] transition-colors">
                        {project.title}
                      </h3>
                      <p className="mt-1 text-sm font-semibold text-[#334155]">
                        {project.subtitle}
                      </p>
                      <p className="prose-justify mt-3 text-sm leading-relaxed text-[#475569]">
                        {project.summary}
                      </p>

                      <div className="mt-5">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                          Technology Stack
                        </p>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {project.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-[#F8FAFC] px-2.5 py-1 text-[11px] font-semibold text-[#0F172A]"
                            >
                              <TechLogo name={tech} className="h-3.5 w-3.5" />
                              <span>{tech}</span>
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-slate-200 pt-4">
                      <Link
                        href={`/portfolio/${project.slug}`}
                        className="inline-flex items-center gap-2 rounded-xl bg-[#0F172A] px-4 py-2.5 text-xs font-bold text-white transition-all hover:bg-[#1D4ED8]"
                      >
                        <span>View Project</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                      <Link
                        href={`/contact?service=${encodeURIComponent(project.category)}`}
                        className="text-xs font-semibold text-[#1D4ED8] hover:underline"
                      >
                        Request Similar Solution
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
