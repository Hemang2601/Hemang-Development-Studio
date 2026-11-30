"use client";

import Link from "next/link";
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Cpu,
  FileText,
  Layers,
  Mail,
  Navigation,
  Play,
  ShieldCheck,
} from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { DynamicYear } from "./DynamicYear";
import { Reveal } from "./MotionPrimitives";
import { COMPANY } from "@/data/company";
import { SERVICES } from "@/data/services";

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Solutions", href: "/solutions" },
  { label: "Technologies", href: "/technologies" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Contact", href: "/contact" },
];

const CORE_TECH = [
  "Next.js & React",
  "TypeScript & JavaScript",
  "Tailwind CSS",
  "Node.js & Express.js",
  "REST APIs",
  "MongoDB & MySQL",
  "Figma & Vercel",
];

export function Footer() {
  const replayIntro = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    window.dispatchEvent(new Event("hds:replay-intro"));
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-slate-200 bg-[#F8FAFC] text-[#475569]">
      <Reveal className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 text-left md:grid-cols-2 lg:grid-cols-12">
          {/* Brand & Introduction */}
          <div className="lg:col-span-4 space-y-4">
            <BrandLogo />
            <p className="text-xs font-bold uppercase tracking-wider text-[#1D4ED8]">
              {COMPANY.tagline}
            </p>
            <p className="max-w-sm text-sm leading-relaxed text-[#475569]">
              {COMPANY.positioning} We combine clean UI/UX design with reliable
              software engineering for startups and growing businesses.
            </p>
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href={`mailto:${COMPANY.email}`}
                className="group inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-[#0F172A] shadow-2xs transition-all hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
              >
                <Mail className="h-3.5 w-3.5 text-[#1D4ED8] transition-transform group-hover:scale-110" />
                <span>{COMPANY.email}</span>
              </a>

              <button
                type="button"
                onClick={replayIntro}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-[#475569] transition-colors hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
              >
                <Play className="h-3 w-3 text-[#1D4ED8]" />
                <span>Replay Intro</span>
              </button>
            </div>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0F172A]">
              <Layers className="h-3.5 w-3.5 text-[#1D4ED8]" />
              <span>Services</span>
            </h3>
            <ul className="mt-4 space-y-2.5">
              {SERVICES.slice(0, 7).map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-block text-sm text-[#475569] transition-all hover:translate-x-0.5 hover:text-[#1D4ED8]"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/services"
                  className="group inline-flex items-center gap-1 text-sm font-bold text-[#1D4ED8] hover:underline"
                >
                  <span>View All Services</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0F172A]">
              <Navigation className="h-3.5 w-3.5 text-[#1D4ED8]" />
              <span>Navigation</span>
            </h3>
            <ul className="mt-4 space-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-block text-sm text-[#475569] transition-all hover:translate-x-0.5 hover:text-[#1D4ED8]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Technologies & Direct Inquiry */}
          <div className="lg:col-span-3 space-y-5">
            <div>
              <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0F172A]">
                <Cpu className="h-3.5 w-3.5 text-[#1D4ED8]" />
                <span>Core Technologies</span>
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {CORE_TECH.map((tech) => (
                  <li key={tech}>
                    <Link
                      href="/technologies"
                      className="inline-block rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-[#0F172A] transition-colors hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
                    >
                      {tech}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-gradient-to-br from-white to-blue-50/50 p-4 shadow-2xs">
              <div className="flex items-center gap-2 text-xs font-bold text-[#0F172A]">
                <ShieldCheck className="h-4 w-4 text-[#1D4ED8]" />
                <span>Start a Consultation</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">
                Have a software, web, or SaaS project in mind? Tell us your
                goals and get a clear plan.
              </p>
              <Link
                href="/contact"
                className="group mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-[#1D4ED8] hover:underline"
              >
                <span>Request Project Quote</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar & Back to Top */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-slate-200 pt-7 text-xs text-[#64748B] sm:flex-row sm:items-center">
          <p>
            &copy; <DynamicYear /> {COMPANY.name}. All Rights Reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link
              href="/privacy-policy"
              className="inline-flex items-center gap-1.5 font-medium text-[#475569] transition-colors hover:text-[#1D4ED8]"
            >
              <FileText className="h-3.5 w-3.5 text-[#64748B]" />
              <span>Privacy Policy</span>
            </Link>
            <Link
              href="/terms-and-conditions"
              className="inline-flex items-center gap-1.5 font-medium text-[#475569] transition-colors hover:text-[#1D4ED8]"
            >
              <FileText className="h-3.5 w-3.5 text-[#64748B]" />
              <span>Terms &amp; Conditions</span>
            </Link>
            <a
              href={`mailto:${COMPANY.email}`}
              className="inline-flex items-center gap-1.5 font-medium text-[#475569] transition-colors hover:text-[#1D4ED8]"
            >
              <Mail className="h-3.5 w-3.5 text-[#1D4ED8]" />
              <span>Direct Email</span>
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 font-semibold text-[#0F172A] transition-all hover:-translate-y-0.5 hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              <span>Top</span>
            </button>
          </div>
        </div>
      </Reveal>
    </footer>
  );
}
