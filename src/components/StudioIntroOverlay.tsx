"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Code2, Database, Globe, Server } from "lucide-react";
import { HdsMonogram } from "./BrandLogo";
import { TechLogo } from "./TechLogo";
import { COMPANY } from "@/data/company";

const INTRO_TECHS = [
  "React",
  "Next.js",
  "TypeScript",
  "JavaScript",
  "Tailwind CSS",
  "Node.js",
  "Express.js",
  "REST APIs",
  "MongoDB",
  "MySQL",
  "Git",
  "GitHub",
  "Postman",
  "Figma",
  "Vercel",
] as const;

let playedInCurrentLoad = false;

export function StudioIntroOverlay() {
  const shouldReduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(() => !playedInCurrentLoad);
  const [phase, setPhase] = useState<1 | 2 | 3>(1);

  useEffect(() => {
    if (shouldReduceMotion) {
      playedInCurrentLoad = true;
      return;
    }

    const scheduleRun = () => {
      playedInCurrentLoad = true;
      const t2 = setTimeout(() => setPhase(2), 1050);
      const t3 = setTimeout(() => setPhase(3), 2200);
      const tEnd = setTimeout(() => setVisible(false), 3800);
      return () => {
        clearTimeout(t2);
        clearTimeout(t3);
        clearTimeout(tEnd);
      };
    };

    let cleanupTimers: (() => void) | undefined;
    if (visible) {
      cleanupTimers = scheduleRun();
    }

    const handleReplay = () => {
      if (cleanupTimers) cleanupTimers();
      setPhase(1);
      setVisible(true);
      cleanupTimers = scheduleRun();
    };

    window.addEventListener("hds:replay-intro", handleReplay);
    return () => {
      if (cleanupTimers) cleanupTimers();
      window.removeEventListener("hds:replay-intro", handleReplay);
    };
  }, [shouldReduceMotion, visible]);

  if (shouldReduceMotion) return null;

  const brandWords = COMPANY.name.split(" ");

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="HEMANG DEVELOPMENT STUDIO Digital Engineering Intro"
          initial={{ opacity: 1, scale: 1 }}
          exit={{
            opacity: 0,
            scale: 1.02,
            transition: { duration: 0.48, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-white px-4 py-8 sm:px-6"
        >
          {/* Architectural Grid & Subtle Corporate Blue Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-corporate-grid opacity-85"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-[460px] w-[460px] rounded-full bg-gradient-to-tr from-[#0F2D6B]/8 via-[#1D4ED8]/8 to-[#0284C7]/8 blur-3xl"
          />

          {/* Top Bar: Phase Indicator + Skip Intro */}
          <div className="absolute left-4 right-4 top-4 z-20 mx-auto flex max-w-6xl items-center justify-between sm:left-6 sm:right-6 sm:top-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/95 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#1D4ED8] shadow-2xs">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#1D4ED8] opacity-55" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#1D4ED8]" />
              </span>
              <span>
                {phase === 1 && "Phase 01 · Brand Reveal"}
                {phase === 2 && "Phase 02 · Technology Stack"}
                {phase === 3 && "Phase 03 · Engineering Architecture"}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setVisible(false)}
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white/95 px-4 py-1.5 text-xs font-bold text-[#0F172A] shadow-2xs transition-colors hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
            >
              <span>Skip Intro</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Center Composition Stage */}
          <div className="relative z-10 flex w-full max-w-5xl flex-col items-center justify-center text-center">
            <div className="relative flex flex-col items-center justify-center">
              <div className="relative flex h-[190px] w-[190px] items-center justify-center md:h-[310px] md:w-[310px]">
                {/* Concentric Rotating Rings (Desktop md+) */}
                <svg
                  viewBox="0 0 310 310"
                  className="pointer-events-none absolute inset-0 hidden h-full w-full md:block animate-[spin_36s_linear_infinite]"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle
                    cx="155"
                    cy="155"
                    r="118"
                    stroke="#CBD5E1"
                    strokeWidth="1.2"
                    strokeDasharray="4 6"
                  />
                  <circle
                    cx="155"
                    cy="155"
                    r="146"
                    stroke="rgba(29, 78, 216, 0.18)"
                    strokeWidth="1"
                  />
                </svg>

                {/* Central Animated HDS Monogram */}
                <div className="relative z-20 flex flex-col items-center">
                  <div className="relative rounded-3xl bg-white/95 p-3 shadow-[0_24px_56px_-14px_rgba(15,45,107,0.22)] ring-1 ring-slate-200">
                    <HdsMonogram size={72} animated />
                  </div>
                  <motion.span
                    aria-hidden="true"
                    initial={{ scale: 0.85, opacity: 0.65 }}
                    animate={{ scale: 1.45, opacity: 0 }}
                    transition={{ duration: 1.1, delay: 0.2, ease: "easeOut" }}
                    className="pointer-events-none absolute inset-0 rounded-3xl border-2 border-[#1D4ED8]/35"
                  />
                </div>

                {/* Desktop Orbital Technology Logos (All 15 Technologies in Phase 2) */}
                {phase >= 2 && (
                  <div className="pointer-events-none absolute inset-0 hidden md:block">
                    {INTRO_TECHS.map((tech, idx) => {
                      const angle =
                        (idx / INTRO_TECHS.length) * 2 * Math.PI - Math.PI / 2;
                      const radius = 142;
                      const x = Math.cos(angle) * radius;
                      const y = Math.sin(angle) * radius;

                      return (
                        <motion.div
                          key={tech}
                          initial={{ opacity: 0.4, scale: 0.6, x: 0, y: 0 }}
                          animate={{ opacity: 1, scale: 1, x, y }}
                          transition={{
                            duration: 0.42,
                            delay: idx * 0.022,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="absolute left-1/2 top-1/2 -ml-5 -mt-5 flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white shadow-sm"
                          title={tech}
                        >
                          <TechLogo name={tech} className="h-5 w-5" />
                        </motion.div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Clean Solid Corporate Brand Name Reveal */}
              <div className="mt-2 sm:mt-3">
                <h1 className="flex flex-wrap items-center justify-center gap-x-2.5 text-lg font-extrabold tracking-[0.12em] text-[#0F172A] sm:text-2xl md:text-[28px]">
                  {brandWords.map((word, wIdx) => (
                    <motion.span
                      key={word}
                      initial={{ opacity: 0.4, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.35,
                        delay: 0.1 + wIdx * 0.09,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className={wIdx === 0 ? "text-[#1D4ED8]" : "text-[#0F172A]"}
                    >
                      {word}
                    </motion.span>
                  ))}
                </h1>

                <p className="mt-1.5 text-xs font-semibold text-[#475569] sm:text-sm">
                  {COMPANY.tagline}
                </p>
              </div>
            </div>

            {/* Mobile Tech Constellation Grid */}
            {phase >= 2 && (
              <motion.div
                initial={{ opacity: 0.5, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28 }}
                className="mt-4 flex max-w-md flex-wrap items-center justify-center gap-1.5 md:hidden"
              >
                {INTRO_TECHS.map((tech) => (
                  <span
                    key={tech}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-[#F8FAFC] px-2 py-1 text-[10px] font-semibold text-[#0F172A]"
                  >
                    <TechLogo name={tech} className="h-3.5 w-3.5" />
                    <span>{tech}</span>
                  </span>
                ))}
              </motion.div>
            )}

            {/* Phase 3: Engineering Architecture Visualization */}
            {phase >= 3 && (
              <motion.div
                initial={{ opacity: 0.4, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                className="mt-5 w-full max-w-3xl"
              >
                <div className="relative grid grid-cols-1 items-center gap-3 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4 shadow-[0_20px_50px_-18px_rgba(15,45,107,0.16)] sm:grid-cols-11">
                  <div className="sm:col-span-3 flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white p-3 text-left">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#1D4ED8]">
                      <Globe className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-bold text-[#0F172A]">
                        Frontend UI
                      </p>
                      <p className="truncate font-mono text-[9.5px] text-[#475569]">
                        Next.js · React
                      </p>
                    </div>
                  </div>

                  <div className="hidden sm:flex sm:col-span-1 items-center justify-center">
                    <svg viewBox="0 0 48 16" className="h-4 w-full" fill="none" aria-hidden="true">
                      <path d="M2 8H46" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="3 3" />
                      <motion.circle
                        cx="6"
                        cy="8"
                        r="3"
                        fill="#1D4ED8"
                        animate={{ cx: [6, 42, 6] }}
                        transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
                      />
                    </svg>
                  </div>

                  <div className="sm:col-span-3 flex items-center gap-2.5 rounded-xl border border-blue-200 bg-white p-3 text-left">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-sky-50 text-[#0284C7]">
                      <Server className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-bold text-[#0F172A]">
                        REST API
                      </p>
                      <p className="truncate font-mono text-[9.5px] text-emerald-700">
                        POST /v1 · 200 OK
                      </p>
                    </div>
                  </div>

                  <div className="hidden sm:flex sm:col-span-1 items-center justify-center">
                    <svg viewBox="0 0 48 16" className="h-4 w-full" fill="none" aria-hidden="true">
                      <path d="M2 8H46" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="3 3" />
                      <motion.circle
                        cx="6"
                        cy="8"
                        r="3"
                        fill="#0284C7"
                        animate={{ cx: [6, 42, 6] }}
                        transition={{ duration: 1.4, delay: 0.35, repeat: Infinity, ease: "easeInOut" }}
                      />
                    </svg>
                  </div>

                  <div className="sm:col-span-3 flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white p-3 text-left">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
                      <Database className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-bold text-[#0F172A]">
                        Database
                      </p>
                      <p className="truncate font-mono text-[9.5px] text-[#475569]">
                        MongoDB · MySQL
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-2.5 flex items-center justify-center gap-2 text-[11px] font-mono text-[#475569]">
                  <Code2 className="h-3.5 w-3.5 text-[#1D4ED8]" />
                  <span>Entering HEMANG DEVELOPMENT STUDIO...</span>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
