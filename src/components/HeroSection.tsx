"use client";

import { useEffect, useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import gsap from "gsap";
import {
  ArrowRight,
  CheckCircle2,
  Code2,
  Database,
  Layers,
  Lock,
  Server,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import { MagneticLink } from "./MagneticLink";
import { AnimatedWordHeading } from "./MotionPrimitives";
import { TechLogo } from "./TechLogo";

const HERO_ORBIT_TECHS = ["React", "Next.js", "TypeScript", "Node.js", "MongoDB", "Figma"];

export function HeroSection() {
  const sceneRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 22 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 22 });

  const sceneRotateX = useTransform(smoothY, [-0.5, 0.5], [2.2, -2.2]);
  const sceneRotateY = useTransform(smoothX, [-0.5, 0.5], [-2.5, 2.5]);
  const badgeShiftX = useTransform(smoothX, [-0.5, 0.5], [-6, 6]);
  const badgeShiftY = useTransform(smoothY, [-0.5, 0.5], [-5, 5]);

  useEffect(() => {
    if (shouldReduceMotion || !sceneRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to(".hero-float-card", {
        y: -5,
        duration: 3.4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: 0.45,
      });
    }, sceneRef);

    return () => ctx.revert();
  }, [shouldReduceMotion]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (shouldReduceMotion) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative overflow-hidden border-b border-slate-200 bg-pearl-radial"
    >
      {/* Subtle Grid & Clean Blue Atmospheric Depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-corporate-grid opacity-90"
      />
      <div
        aria-hidden="true"
        className="animate-mesh-drift pointer-events-none absolute -right-28 -top-24 h-[460px] w-[460px] rounded-full bg-gradient-to-br from-[#0F2D6B]/6 via-[#1D4ED8]/6 to-[#0284C7]/6 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 sm:pb-20 sm:pt-16 lg:px-8 lg:pb-24 lg:pt-20">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Authoritative Corporate Typography & CTAs */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-1.5 shadow-2xs">
              <span className="h-2 w-2 rounded-full bg-[#1D4ED8]" />
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#0F2D6B]">
                INDEPENDENT SOFTWARE DEVELOPMENT STUDIO
              </span>
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl lg:text-[50px] lg:leading-[1.09]">
              <AnimatedWordHeading
                text="WE TURN COMPLEX IDEAS INTO POWERFUL DIGITAL SOLUTIONS."
                accentWord="POWERFUL"
              />
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-[#475569] sm:text-[17.5px]">
              We build reliable websites, modern web applications, and custom
              software that help your business grow with clear design and solid
              engineering.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <MagneticLink
                href="/solutions"
                className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#0F2D6B] to-[#1D4ED8] px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-blue-900/20 transition-all duration-200 hover:shadow-lg hover:shadow-blue-800/25 active:scale-[0.98]"
              >
                <span>Explore Our Solutions</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </MagneticLink>

              <MagneticLink
                href="/contact"
                className="group inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-[#0F172A] shadow-2xs transition-all duration-200 hover:border-[#1D4ED8] hover:bg-[#F8FAFC] hover:text-[#1D4ED8] active:scale-[0.98]"
              >
                <Terminal className="h-4 w-4 text-[#1D4ED8] transition-transform duration-200 group-hover:scale-110" />
                <span>Let&apos;s Build Something</span>
              </MagneticLink>
            </div>

            {/* Brand Tagline & Verified Engineering Pillars */}
            <div className="space-y-3 border-t border-slate-200 pt-5">
              <p className="text-xs font-semibold tracking-wide text-[#475569]">
                &ldquo;Your Vision. Our Technology. Limitless Possibilities.&rdquo;
              </p>
              <div className="grid grid-cols-1 gap-2 text-xs font-semibold text-[#0F172A] sm:grid-cols-3">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1D4ED8]" />
                  <span>Clean TypeScript Code</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0284C7]" />
                  <span>Figma to Live Product</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1D4ED8]" />
                  <span>Fast Cloud Hosting</span>
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Engineering Scene with Subtle Mouse Depth */}
          <div
            ref={sceneRef}
            className="lg:col-span-6"
            style={{ perspective: 1100 }}
          >
            <motion.div
              style={
                shouldReduceMotion
                  ? undefined
                  : { rotateX: sceneRotateX, rotateY: sceneRotateY }
              }
              className="relative mx-auto max-w-[610px]"
            >
              {/* Top Status Strip */}
              <motion.div
                style={
                  shouldReduceMotion
                    ? undefined
                    : { x: badgeShiftX, y: badgeShiftY }
                }
                className="mb-3 flex flex-wrap items-center justify-between gap-2"
              >
                <div className="hero-float-card inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-1.5 shadow-xs">
                  <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-blue-50 text-[#1D4ED8]">
                    <Layers className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-[11px] font-bold text-[#0F172A]">
                    HDS Engineering Workspace
                  </span>
                </div>

                <div className="hero-float-card inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 shadow-xs">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#0284C7]" />
                  <span className="text-[11px] font-bold text-[#0F172A]">
                    Tested &amp; Reliable
                  </span>
                </div>
              </motion.div>

              {/* Floating Browser Window */}
              <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_30px_72px_-22px_rgba(15,23,42,0.15)]">
                {/* Browser Chrome */}
                <div className="flex items-center justify-between gap-2 border-b border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 sm:px-4">
                  <div className="flex shrink-0 items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                    <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                    <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                  </div>
                  <div className="flex min-w-0 items-center gap-1.5 truncate rounded-md border border-slate-200 bg-white px-2.5 py-0.5 text-[10.5px] font-mono text-[#475569]">
                    <Lock className="h-2.5 w-2.5 shrink-0 text-emerald-600" />
                    <span className="truncate">studio.hds.engineering/architecture</span>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[10px] font-bold text-emerald-700">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
                    <span className="hidden sm:inline">200 OK</span>
                  </span>
                </div>

                {/* Scene Canvas */}
                <div className="space-y-3.5 bg-gradient-to-br from-white via-[#F8FAFC] to-blue-50/40 p-4 sm:p-5">
                  {/* Connected Node Architecture */}
                  <div className="rounded-xl border border-slate-200 bg-white p-3.5 shadow-2xs">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#0F2D6B]">
                        Full-Stack System Flow
                      </span>
                      <span className="rounded-md bg-blue-50 px-2 py-0.5 text-[10px] font-bold text-[#1D4ED8]">
                        End-to-End
                      </span>
                    </div>

                    <div className="mt-3 grid grid-cols-3 items-center gap-2">
                      <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-[#F8FAFC] p-2.5 min-w-0">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#1D4ED8]">
                          <Layers className="h-3.5 w-3.5" />
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-[10.5px] font-bold text-[#0F172A]">
                            Frontend
                          </p>
                          <p className="truncate text-[9.5px] text-[#475569]">
                            Next.js UI
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 rounded-xl border border-blue-200 bg-blue-50/45 p-2.5 min-w-0">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-sky-50 text-[#0284C7]">
                          <Server className="h-3.5 w-3.5" />
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-[10.5px] font-bold text-[#0F172A]">
                            REST API
                          </p>
                          <p className="truncate text-[9.5px] text-[#475569]">
                            Node · Express
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-[#F8FAFC] p-2.5 min-w-0">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
                          <Database className="h-3.5 w-3.5" />
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-[10.5px] font-bold text-[#0F172A]">
                            Database
                          </p>
                          <p className="truncate text-[9.5px] text-[#475569]">
                            Mongo · MySQL
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Animated Connection Pulse Bar */}
                    <div className="mt-2.5 flex items-center gap-2 px-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#1D4ED8]" />
                      <div className="relative h-[2px] flex-1 overflow-hidden rounded-full bg-slate-200">
                        <motion.span
                          aria-hidden="true"
                          animate={
                            shouldReduceMotion
                              ? undefined
                              : { x: ["-30%", "130%"] }
                          }
                          transition={{
                            duration: 2.6,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }}
                          className="absolute inset-y-0 w-1/3 rounded-full bg-gradient-to-r from-[#1D4ED8] to-[#0284C7]"
                        />
                      </div>
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
                    </div>
                  </div>

                  {/* Code Panel + Dashboard Panel */}
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div className="min-w-0 rounded-xl border border-slate-200 bg-white p-3.5">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#0F172A]">
                          <Code2 className="h-3.5 w-3.5 text-[#1D4ED8]" />
                          <span>Clean API Code</span>
                        </div>
                        <span className="font-mono text-[9.5px] text-[#64748B]">
                          route.ts
                        </span>
                      </div>
                      <div className="mt-2.5 space-y-1.5 font-mono text-[10px]">
                        <div className="truncate rounded-md border border-slate-200 bg-[#F8FAFC] px-2.5 py-1 text-[#1D4ED8]">
                          const valid = schema.safeParse(body);
                        </div>
                        <div className="truncate rounded-md border border-slate-200 bg-[#F8FAFC] px-2.5 py-1 text-[#0F172A]">
                          await service.save(valid.data);
                        </div>
                        <div className="truncate rounded-md border border-emerald-200 bg-emerald-50/70 px-2.5 py-1 text-emerald-800">
                          return Response.json(&#123; ok: true &#125;);
                        </div>
                      </div>
                    </div>

                    <div className="min-w-0 rounded-xl border border-slate-200 bg-white p-3.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-bold text-[#0F172A]">
                          Launch Readiness
                        </span>
                        <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-[9.5px] font-bold text-emerald-700">
                          Ready
                        </span>
                      </div>
                      <div className="mt-3 flex h-12 items-end gap-1.5">
                        {[42, 64, 54, 78, 70, 92, 86].map((h, i) => (
                          <motion.div
                            key={i}
                            animate={
                              shouldReduceMotion
                                ? undefined
                                : { scaleY: [0.88, 1, 0.92, 1] }
                            }
                            transition={{
                              duration: 3.4,
                              delay: i * 0.12,
                              repeat: Infinity,
                              ease: "easeInOut",
                            }}
                            style={{ height: `${h}%`, transformOrigin: "bottom" }}
                            className="flex-1 rounded-t-md bg-gradient-to-t from-[#0F2D6B] to-[#1D4ED8]"
                          />
                        ))}
                      </div>
                      <div className="mt-2.5 flex items-center justify-between text-[10px] text-[#475569]">
                        <span>UI / API / DB</span>
                        <span className="font-bold text-[#0F172A]">Vercel Ready</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Technology Orbit Strip Below Frame */}
              <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-2.5 shadow-2xs">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#475569]">
                  Core Stack
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  {HERO_ORBIT_TECHS.map((tech) => (
                    <span
                      key={tech}
                      title={tech}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-[#F8FAFC] px-2.5 py-1 text-[10.5px] font-semibold text-[#0F172A] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1D4ED8]/40 hover:bg-white"
                    >
                      <TechLogo name={tech} className="h-3.5 w-3.5" />
                      <span className="hidden sm:inline">{tech}</span>
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
