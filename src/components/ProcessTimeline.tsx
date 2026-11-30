"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CheckCircle2 } from "lucide-react";
import { PROCESS_STEPS, type ProcessStep } from "@/data/company";

function StepIllustration({ type }: { type: ProcessStep["illustrationKey"] }) {
  switch (type) {
    case "discovery":
      return (
        <svg viewBox="0 0 64 44" className="h-11 w-16" fill="none" aria-hidden="true">
          <rect x="4" y="6" width="56" height="32" rx="6" fill="#EFF6FF" stroke="#BFDBFE" />
          <circle cx="24" cy="22" r="8" stroke="#1D4ED8" strokeWidth="2" />
          <path d="M30 28L35 33" stroke="#1D4ED8" strokeWidth="2" strokeLinecap="round" />
          <path d="M40 16H53M40 22H50M40 28H48" stroke="#0284C7" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "architecture":
      return (
        <svg viewBox="0 0 64 44" className="h-11 w-16" fill="none" aria-hidden="true">
          <rect x="4" y="6" width="56" height="32" rx="6" fill="#F0F9FF" stroke="#BAE6FD" />
          <rect x="24" y="10" width="16" height="8" rx="2" fill="#0F2D6B" />
          <rect x="11" y="26" width="14" height="8" rx="2" fill="#1D4ED8" />
          <rect x="39" y="26" width="14" height="8" rx="2" fill="#0284C7" />
          <path d="M32 18V22M18 22H46M18 22V26M46 22V26" stroke="#475569" strokeWidth="1.6" />
        </svg>
      );
    case "design":
      return (
        <svg viewBox="0 0 64 44" className="h-11 w-16" fill="none" aria-hidden="true">
          <rect x="4" y="6" width="56" height="32" rx="6" fill="#EFF6FF" stroke="#BFDBFE" />
          <rect x="12" y="12" width="18" height="20" rx="3" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="1.6" />
          <rect x="34" y="12" width="18" height="9" rx="2.5" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.4" />
          <rect x="34" y="24" width="18" height="8" rx="2.5" fill="#1D4ED8" />
        </svg>
      );
    case "development":
      return (
        <svg viewBox="0 0 64 44" className="h-11 w-16" fill="none" aria-hidden="true">
          <rect x="4" y="6" width="56" height="32" rx="6" fill="#EFF6FF" stroke="#BFDBFE" />
          <path d="M23 16L16 22L23 28" stroke="#1D4ED8" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M41 16L48 22L41 28" stroke="#0284C7" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M35 14L29 30" stroke="#0F2D6B" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "qa":
      return (
        <svg viewBox="0 0 64 44" className="h-11 w-16" fill="none" aria-hidden="true">
          <rect x="4" y="6" width="56" height="32" rx="6" fill="#F0FDF4" stroke="#BBF7D0" />
          <circle cx="32" cy="22" r="10" fill="#FFFFFF" stroke="#059669" strokeWidth="1.8" />
          <path d="M27.5 22L30.8 25.2L37 18.8" stroke="#059669" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "deployment":
      return (
        <svg viewBox="0 0 64 44" className="h-11 w-16" fill="none" aria-hidden="true">
          <rect x="4" y="6" width="56" height="32" rx="6" fill="#F0F9FF" stroke="#BAE6FD" />
          <path d="M32 12L42 29H22L32 12Z" fill="#0F2D6B" />
          <circle cx="48" cy="15" r="3" fill="#0284C7" />
          <path d="M14 31H50" stroke="#94A3B8" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
  }
}

export function ProcessTimeline() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStep = PROCESS_STEPS[activeIndex];

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !sectionRef.current) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.from(".process-line-fill", {
        scaleX: 0,
        transformOrigin: "left center",
        duration: 1.0,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="border-y border-slate-200 bg-[#F8FAFC] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full border border-slate-200 bg-white px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#0F2D6B]">
            Our Methodology
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
            FROM IDEA TO SUCCESSFUL LAUNCH.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#475569]">
            Every HDS engagement follows a structured six-stage lifecycle so
            your product moves from discovery to production with clarity and
            predictability.
          </p>
        </div>

        {/* Desktop Interactive Horizontal Timeline + Spacious 3x2 Cards (lg+) */}
        <div className="mt-14 hidden lg:block">
          {/* Interactive Horizontal Rail */}
          <div className="relative mx-auto max-w-5xl">
            <div
              aria-hidden="true"
              className="absolute left-10 right-10 top-6 h-[2px] bg-slate-200"
            >
              <div className="process-line-fill h-full w-full bg-gradient-to-r from-[#0F2D6B] via-[#1D4ED8] to-[#0284C7]" />
            </div>

            <div className="relative z-10 grid grid-cols-6 gap-2">
              {PROCESS_STEPS.map((step, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={step.number}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className="group flex flex-col items-center text-center focus:outline-none"
                  >
                    <span
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl border-2 text-sm font-extrabold transition-all duration-200 ${
                        isActive
                          ? "border-[#0F2D6B] bg-gradient-to-br from-[#0F2D6B] to-[#1D4ED8] text-white shadow-md shadow-blue-900/20 scale-105"
                          : "border-blue-200 bg-white text-[#1D4ED8] group-hover:border-[#1D4ED8]"
                      }`}
                    >
                      {step.number}
                    </span>
                    <span
                      className={`mt-2.5 text-xs font-bold transition-colors ${
                        isActive
                          ? "text-[#0F2D6B]"
                          : "text-[#475569] group-hover:text-[#0F172A]"
                      }`}
                    >
                      {step.shortTitle}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Stage Spotlight Panel */}
          <div className="mx-auto mt-8 max-w-5xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep.number}
                initial={{ opacity: 0.7, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0.4, y: -6 }}
                transition={{ duration: 0.22 }}
                className="flex items-center justify-between gap-8 rounded-3xl border border-slate-200 bg-white p-7 shadow-[0_18px_45px_-20px_rgba(15,45,107,0.14)]"
              >
                <div className="flex items-start gap-5">
                  <div className="shrink-0 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-3">
                    <StepIllustration type={activeStep.illustrationKey} />
                  </div>
                  <div className="text-left">
                    <div className="flex items-center gap-2.5">
                      <span className="rounded-md bg-blue-50 px-2.5 py-0.5 text-xs font-extrabold text-[#1D4ED8]">
                        Stage {activeStep.number}
                      </span>
                      <h3 className="text-xl font-extrabold text-[#0F172A]">
                        {activeStep.title}
                      </h3>
                    </div>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#475569]">
                      {activeStep.description}
                    </p>
                  </div>
                </div>

                <div className="shrink-0 rounded-2xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-left">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#1D4ED8]">
                    Key Output
                  </p>
                  <p className="mt-1 flex items-center gap-1.5 text-xs font-bold text-[#0F172A]">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                    <span>{activeStep.deliverable}</span>
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Spacious 3x2 Overview Cards */}
          <div className="mt-8 grid grid-cols-3 gap-5">
            {PROCESS_STEPS.map((step, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={step.number}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`card-corporate flex flex-col items-start rounded-2xl p-6 text-left transition-all ${
                    isActive
                      ? "border-[#1D4ED8] ring-2 ring-[#1D4ED8]/10"
                      : ""
                  }`}
                >
                  <div className="flex w-full items-center justify-between gap-3">
                    <StepIllustration type={step.illustrationKey} />
                    <span className="font-mono text-xs font-extrabold text-[#1D4ED8]">
                      {step.number}
                    </span>
                  </div>
                  <h3 className="mt-4 text-base font-extrabold text-[#0F172A]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#475569]">
                    {step.description}
                  </p>
                  <div className="mt-4 w-full border-t border-slate-100 pt-3">
                    <span className="text-[11px] font-semibold text-[#1D4ED8]">
                      Output: {step.deliverable}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Mobile & Tablet Vertical Timeline (< lg) */}
        <div className="relative mt-12 space-y-5 lg:hidden">
          <div
            aria-hidden="true"
            className="absolute bottom-6 left-5 top-6 w-[2px] bg-gradient-to-b from-[#0F2D6B] via-[#1D4ED8] to-[#0284C7]"
          />

          {PROCESS_STEPS.map((step) => (
            <div key={step.number} className="relative flex gap-4 pl-1">
              <div className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border-2 border-[#1D4ED8] bg-white text-xs font-extrabold text-[#1D4ED8] shadow-xs">
                {step.number}
              </div>

              <div className="card-corporate flex-1 rounded-2xl p-5 text-left">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-base font-bold text-[#0F172A]">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                      {step.description}
                    </p>
                  </div>
                  <div className="hidden shrink-0 sm:block">
                    <StepIllustration type={step.illustrationKey} />
                  </div>
                </div>
                <div className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-blue-50 px-3 py-1 text-xs font-semibold text-[#1D4ED8]">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>{step.deliverable}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
