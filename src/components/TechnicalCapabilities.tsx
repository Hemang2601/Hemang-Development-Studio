"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Cpu, Database, Layout, Wrench } from "lucide-react";
import { TECHNOLOGIES, TECH_CATEGORIES, type TechCategory } from "@/data/technologies";
import { TechLogo } from "./TechLogo";
import { Reveal } from "./MotionPrimitives";

const DISCIPLINE_META: Record<
  TechCategory,
  {
    label: string;
    icon: typeof Layout;
    summary: string;
    accent: string;
  }
> = {
  Frontend: {
    label: "Frontend Engineering",
    icon: Layout,
    summary: "Fast, clean user interfaces built with React, Next.js, TypeScript, JavaScript, and Tailwind CSS.",
    accent: "text-[#1D4ED8] bg-blue-50 border-blue-200",
  },
  Backend: {
    label: "Backend Engineering",
    icon: Cpu,
    summary: "Reliable server logic and clean REST APIs built with Node.js and Express.js.",
    accent: "text-[#0284C7] bg-sky-50 border-sky-200",
  },
  Database: {
    label: "Database Engineering",
    icon: Database,
    summary: "Safe, well-structured data storage using MongoDB and MySQL databases.",
    accent: "text-emerald-700 bg-emerald-50 border-emerald-200",
  },
  Tools: {
    label: "Development Tools",
    icon: Wrench,
    summary: "Design, API testing, version control, and cloud launch with Figma, Postman, Git, GitHub, and Vercel.",
    accent: "text-[#0F172A] bg-slate-100 border-slate-200",
  },
};

export function TechnicalCapabilities({
  hideHeader = false,
}: {
  hideHeader?: boolean;
}) {
  const [selected, setSelected] = useState<"All" | TechCategory>("All");

  const filtered =
    selected === "All"
      ? TECHNOLOGIES
      : TECHNOLOGIES.filter((t) => t.category === selected);

  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className={`flex flex-col items-start justify-between gap-6 ${
            hideHeader ? "" : "lg:flex-row lg:items-end"
          }`}
        >
          {!hideHeader && (
            <Reveal className="max-w-2xl text-left">
              <span className="inline-block rounded-full border border-slate-200 bg-[#F8FAFC] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#0F2D6B]">
                Technical Capabilities
              </span>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
                ENGINEERED WITH THE RIGHT TECHNOLOGY.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#475569]">
                We use proven frontend, backend, database, and cloud tools so
                your software stays fast, safe, and easy to grow over time.
              </p>
            </Reveal>
          )}

          {/* Interactive Discipline Filter */}
          <div
            role="tablist"
            aria-label="Filter technical capabilities"
            className="flex flex-wrap gap-1.5 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-1.5"
          >
            {(["All", ...TECH_CATEGORIES] as const).map((tab) => {
              const active = selected === tab;
              const label = tab === "All" ? "All Disciplines" : DISCIPLINE_META[tab].label;
              return (
                <button
                  key={tab}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setSelected(tab)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-bold transition-all ${
                    active
                      ? "border border-slate-200 bg-white text-[#1D4ED8] shadow-xs"
                      : "text-[#475569] hover:text-[#0F172A]"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Animated Technical Stack Topology */}
        <Reveal delay={0.05} className="mt-10">
          <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-[#F8FAFC] p-5 sm:p-7">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-bold uppercase tracking-wider text-[#0F2D6B]">
                How Our Stack Connects
              </p>
              <AnimatePresence mode="wait">
                <motion.p
                  key={selected}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.2 }}
                  className="text-xs font-medium text-[#475569]"
                >
                  {selected === "All"
                    ? "Complete connection from user interface to API and database"
                    : DISCIPLINE_META[selected].summary}
                </motion.p>
              </AnimatePresence>
            </div>

            <div className="relative grid grid-cols-1 items-center gap-4 lg:grid-cols-11">
              {/* Frontend Node */}
              <div
                className={`lg:col-span-3 rounded-2xl border bg-white p-4 text-left transition-all duration-200 ${
                  selected === "Frontend"
                    ? "border-[#1D4ED8] ring-2 ring-[#1D4ED8]/15 shadow-sm"
                    : "border-slate-200 shadow-2xs"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-[#1D4ED8]">
                    <Layout className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-extrabold text-[#0F172A]">
                      Frontend Engineering
                    </p>
                    <p className="text-[11px] text-[#475569]">Client &amp; SSR</p>
                  </div>
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {["React", "Next.js", "TypeScript", "Tailwind CSS"].map((t) => (
                    <span
                      key={t}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-[#F8FAFC] px-2 py-1 text-[10.5px] font-semibold text-[#0F172A]"
                    >
                      <TechLogo name={t} className="h-3.5 w-3.5" />
                      <span>{t}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Animated SVG Connector 1 */}
              <div className="hidden lg:flex lg:col-span-1 items-center justify-center">
                <svg viewBox="0 0 60 20" className="h-5 w-full" fill="none" aria-hidden="true">
                  <path d="M2 10H58" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="4 4" />
                  <motion.circle
                    cx="10"
                    cy="10"
                    r="3"
                    fill="#1D4ED8"
                    animate={{ cx: [6, 54, 6] }}
                    transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
                  />
                </svg>
              </div>

              {/* Backend Node */}
              <div
                className={`lg:col-span-3 rounded-2xl border bg-white p-4 text-left transition-all duration-200 ${
                  selected === "Backend"
                    ? "border-[#0284C7] ring-2 ring-[#0284C7]/15 shadow-sm"
                    : "border-blue-200 shadow-xs"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-50 text-[#0284C7]">
                    <Cpu className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-extrabold text-[#0F172A]">
                      Backend Engineering
                    </p>
                    <p className="text-[11px] text-[#475569]">API &amp; Logic</p>
                  </div>
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {["Node.js", "Express.js", "REST APIs"].map((t) => (
                    <span
                      key={t}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-[#F8FAFC] px-2 py-1 text-[10.5px] font-semibold text-[#0F172A]"
                    >
                      <TechLogo name={t} className="h-3.5 w-3.5" />
                      <span>{t}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Animated SVG Connector 2 */}
              <div className="hidden lg:flex lg:col-span-1 items-center justify-center">
                <svg viewBox="0 0 60 20" className="h-5 w-full" fill="none" aria-hidden="true">
                  <path d="M2 10H58" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="4 4" />
                  <motion.circle
                    cx="10"
                    cy="10"
                    r="3"
                    fill="#0284C7"
                    animate={{ cx: [6, 54, 6] }}
                    transition={{ duration: 2.8, delay: 0.6, repeat: Infinity, ease: "easeInOut" }}
                  />
                </svg>
              </div>

              {/* Database Node */}
              <div
                className={`lg:col-span-3 rounded-2xl border bg-white p-4 text-left transition-all duration-200 ${
                  selected === "Database"
                    ? "border-emerald-600 ring-2 ring-emerald-500/15 shadow-sm"
                    : "border-slate-200 shadow-2xs"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                    <Database className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-extrabold text-[#0F172A]">
                      Database Engineering
                    </p>
                    <p className="text-[11px] text-[#475569]">Document &amp; SQL</p>
                  </div>
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {["MongoDB", "MySQL"].map((t) => (
                    <span
                      key={t}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-[#F8FAFC] px-2 py-1 text-[10.5px] font-semibold text-[#0F172A]"
                    >
                      <TechLogo name={t} className="h-3.5 w-3.5" />
                      <span>{t}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Development Tools Bar */}
            <div
              className={`mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border bg-white px-4 py-3 transition-all duration-200 ${
                selected === "Tools"
                  ? "border-[#1D4ED8] ring-2 ring-[#1D4ED8]/10"
                  : "border-slate-200"
              }`}
            >
              <div className="flex items-center gap-2">
                <Wrench className="h-4 w-4 text-[#1D4ED8]" />
                <span className="text-xs font-bold text-[#0F172A]">
                  Development Tools &amp; Cloud Workflow:
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {["Git", "GitHub", "Postman", "Figma", "Vercel"].map((tool) => (
                  <span
                    key={tool}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-[#F8FAFC] px-2.5 py-1 text-[11px] font-semibold text-[#0F172A] transition-colors hover:border-[#1D4ED8]/40 hover:bg-white"
                  >
                    <TechLogo name={tool} className="h-3.5 w-3.5" />
                    <span>{tool}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        {/* Discipline Matrix / Filtered Cards with Smooth Switching */}
        <AnimatePresence mode="wait">
          {selected === "All" ? (
            <motion.div
              key="all"
              initial={{ opacity: 0.7, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0.4, y: -6 }}
              transition={{ duration: 0.22 }}
              className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2"
            >
              {TECH_CATEGORIES.map((category, catIdx) => {
                const meta = DISCIPLINE_META[category];
                const Icon = meta.icon;
                const items = TECHNOLOGIES.filter((t) => t.category === category);

                return (
                  <Reveal key={category} delay={catIdx * 0.05}>
                    <div className="card-corporate h-full rounded-3xl p-6 text-left sm:p-7">
                      <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
                        <div className="flex items-center gap-3">
                          <span
                            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${meta.accent}`}
                          >
                            <Icon className="h-5 w-5" />
                          </span>
                          <div>
                            <h3 className="text-lg font-extrabold text-[#0F172A]">
                              {meta.label}
                            </h3>
                            <p className="text-xs text-[#475569]">{meta.summary}</p>
                          </div>
                        </div>
                      </div>

                      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {items.map((tech) => (
                          <div
                            key={tech.name}
                            className="group flex items-center gap-3 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1D4ED8]/40 hover:bg-white hover:shadow-xs"
                          >
                            <span
                              style={{
                                boxShadow: `0 0 0 0 ${tech.badgeColor}20`,
                              }}
                              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white transition-all duration-200 group-hover:scale-110 group-hover:border-[#1D4ED8]/35"
                            >
                              <TechLogo name={tech.name} className="h-6 w-6" />
                            </span>
                            <div className="min-w-0">
                              <p className="truncate text-sm font-bold text-[#0F172A] group-hover:text-[#1D4ED8]">
                                {tech.name}
                              </p>
                              <p className="truncate text-[11px] font-medium text-[#475569]">
                                {tech.role}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </motion.div>
          ) : (
            <motion.div
              key={selected}
              initial={{ opacity: 0.7, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0.4, y: -6 }}
              transition={{ duration: 0.22 }}
              className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
            >
              {filtered.map((tech, idx) => (
                <motion.div
                  key={tech.name}
                  initial={{ opacity: 0.78, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.24, delay: Math.min(idx * 0.03, 0.18) }}
                  className="card-corporate group rounded-2xl p-6 text-left"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-slate-200 bg-[#F8FAFC] transition-transform duration-200 group-hover:scale-110 group-hover:bg-white">
                      <TechLogo name={tech.name} className="h-7 w-7" />
                    </div>
                    <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#1D4ED8]">
                      {tech.category}
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg font-bold text-[#0F172A] transition-colors group-hover:text-[#1D4ED8]">
                    {tech.name}
                  </h3>
                  <p className="text-xs font-semibold text-[#1D4ED8]">{tech.role}</p>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#475569]">
                    {tech.description}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
