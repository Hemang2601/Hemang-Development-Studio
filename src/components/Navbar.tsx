"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Briefcase,
  ChevronDown,
  Cpu,
  FolderKanban,
  Home,
  Info,
  Layers,
  Mail,
  Menu,
  Send,
  X,
} from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { MagneticLink } from "./MagneticLink";
import { SERVICES } from "@/data/services";
import { COMPANY } from "@/data/company";
import { ServiceIcon } from "./ServiceIcon";

const NAV_LINKS = [
  { label: "Home", href: "/", icon: Home },
  { label: "About", href: "/about", icon: Info },
  { label: "Services", href: "/services", icon: Layers, hasDropdown: "services" as const },
  { label: "Solutions", href: "/solutions", icon: Briefcase },
  { label: "Technologies", href: "/technologies", icon: Cpu },
  { label: "Portfolio", href: "/portfolio", icon: FolderKanban },
  { label: "Contact", href: "/contact", icon: Send },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpenPath, setMobileOpenPath] = useState<string | null>(null);
  const [servicesDropdownPath, setServicesDropdownPath] = useState<string | null>(null);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const headerRef = useRef<HTMLElement>(null);

  const mobileOpen = mobileOpenPath === pathname;
  const servicesDropdownOpen = servicesDropdownPath === pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setServicesDropdownPath(null);
        setMobileOpenPath(null);
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setServicesDropdownPath(null);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, []);

  const handleMouseEnter = () => {
    if (dropdownTimeout.current) clearTimeout(dropdownTimeout.current);
    setServicesDropdownPath(pathname);
  };

  const handleMouseLeave = () => {
    dropdownTimeout.current = setTimeout(() => {
      setServicesDropdownPath(null);
    }, 150);
  };

  const closeMenus = () => {
    setMobileOpenPath(null);
    setServicesDropdownPath(null);
  };

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <header
        ref={headerRef}
        className="sticky top-0 z-50 w-full px-2 pt-2.5 sm:px-4 sm:pt-3"
      >
        <div
          className={`mx-auto max-w-7xl rounded-2xl border transition-all duration-300 ${
            scrolled
              ? "border-slate-200 bg-white/95 shadow-[0_16px_44px_-16px_rgba(15,23,42,0.12)] backdrop-blur-xl"
              : "border-slate-200/90 bg-white/90 shadow-[0_6px_24px_-12px_rgba(15,23,42,0.06)] backdrop-blur-md"
          }`}
        >
          <div className="flex h-[68px] items-center justify-between gap-2 px-3.5 sm:px-5 lg:px-6">
            {/* Left: HDS Monogram + HEMANG DEVELOPMENT STUDIO */}
            <BrandLogo onClick={closeMenus} />

            {/* Center: Single-Line Navigation Links */}
            <nav
              aria-label="Primary Navigation"
              className="hidden items-center gap-0.5 lg:flex"
            >
              {NAV_LINKS.map((item) => {
                const active = isActive(item.href);
                const Icon = item.icon;

                if (item.hasDropdown === "services") {
                  return (
                    <div
                      key={item.href}
                      className="relative"
                      onMouseEnter={handleMouseEnter}
                      onMouseLeave={handleMouseLeave}
                    >
                      <button
                        type="button"
                        aria-expanded={servicesDropdownOpen}
                        onClick={() =>
                          setServicesDropdownPath((v) =>
                            v === pathname ? null : pathname
                          )
                        }
                        className={`group relative inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl px-2.5 py-2 text-[13px] font-semibold transition-colors xl:px-3 ${
                          active
                            ? "text-[#1D4ED8]"
                            : "text-[#334155] hover:text-[#1D4ED8]"
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="nav-active-pill"
                            transition={{ type: "spring", stiffness: 360, damping: 30 }}
                            className="absolute inset-0 -z-10 rounded-xl border border-blue-200/80 bg-blue-50/85"
                          />
                        )}
                        <Icon className="h-3.5 w-3.5 shrink-0 opacity-75 transition-transform duration-200 group-hover:scale-110" />
                        <span>{item.label}</span>
                        <ChevronDown
                          className={`h-3.5 w-3.5 shrink-0 transition-transform duration-200 ${
                            servicesDropdownOpen ? "rotate-180 text-[#1D4ED8]" : ""
                          }`}
                        />
                        <span
                          aria-hidden="true"
                          className="absolute bottom-1 left-3 right-3 h-[1.5px] origin-left scale-x-0 rounded-full bg-[#1D4ED8] transition-transform duration-200 group-hover:scale-x-100"
                        />
                      </button>

                      <AnimatePresence>
                        {servicesDropdownOpen && (
                          <motion.div
                            initial={{ opacity: 0, y: 10, scale: 0.98 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 6, scale: 0.98 }}
                            transition={{ duration: 0.18, ease: "easeOut" }}
                            className="absolute left-1/2 top-full mt-3 w-[640px] -translate-x-1/2 rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_30px_70px_-18px_rgba(15,23,42,0.16)]"
                          >
                            <div className="mb-3 flex items-center justify-between border-b border-slate-100 pb-3">
                              <div>
                                <p className="text-xs font-bold uppercase tracking-wider text-[#1D4ED8]">
                                  Engineering Services
                                </p>
                                <p className="text-xs text-[#475569]">
                                  End-to-end capabilities from discovery to cloud launch
                                </p>
                              </div>
                              <Link
                                href="/services"
                                onClick={closeMenus}
                                className="inline-flex items-center gap-1 rounded-lg bg-blue-50 px-2.5 py-1 text-xs font-bold text-[#1D4ED8] transition-colors hover:bg-blue-100"
                              >
                                All 10 Services
                                <ArrowRight className="h-3.5 w-3.5" />
                              </Link>
                            </div>

                            <div className="grid grid-cols-2 gap-1.5">
                              {SERVICES.slice(0, 8).map((service, sIdx) => (
                                <motion.div
                                  key={service.slug}
                                  initial={{ opacity: 0, y: 6 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  transition={{
                                    duration: 0.2,
                                    delay: sIdx * 0.025,
                                    ease: "easeOut",
                                  }}
                                >
                                  <Link
                                    href={`/services/${service.slug}`}
                                    onClick={closeMenus}
                                    className="group flex items-start gap-3 rounded-xl p-2.5 transition-colors hover:bg-[#F8FAFC]"
                                  >
                                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#1D4ED8] transition-all duration-200 group-hover:scale-105 group-hover:bg-[#1D4ED8] group-hover:text-white">
                                      <ServiceIcon name={service.iconName} className="h-4 w-4" />
                                    </span>
                                    <div className="min-w-0">
                                      <p className="text-[13px] font-semibold text-[#0F172A] group-hover:text-[#1D4ED8]">
                                        {service.title}
                                      </p>
                                      <p className="line-clamp-1 text-[11px] text-[#475569]">
                                        {service.tagline}
                                      </p>
                                    </div>
                                  </Link>
                                </motion.div>
                              ))}
                            </div>

                            <div className="mt-3 flex items-center justify-between rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-2.5">
                              <span className="text-xs font-medium text-[#475569]">
                                Need API engineering or business automation?
                              </span>
                              <Link
                                href="/services"
                                onClick={closeMenus}
                                className="text-xs font-bold text-[#1D4ED8] hover:underline"
                              >
                                Explore Full Catalog →
                              </Link>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={closeMenus}
                    className={`group relative inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl px-2.5 py-2 text-[13px] font-semibold transition-colors xl:px-3 ${
                      active
                        ? "text-[#1D4ED8]"
                        : "text-[#334155] hover:text-[#1D4ED8]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{ type: "spring", stiffness: 360, damping: 30 }}
                        className="absolute inset-0 -z-10 rounded-xl border border-blue-200/80 bg-blue-50/85"
                      />
                    )}
                    <Icon className="h-3.5 w-3.5 shrink-0 opacity-70 transition-transform duration-200 group-hover:scale-110" />
                    <span>{item.label}</span>
                    {!active && (
                      <span
                        aria-hidden="true"
                        className="absolute bottom-1 left-3 right-3 h-[1.5px] origin-left scale-x-0 rounded-full bg-[#1D4ED8] transition-transform duration-200 group-hover:scale-x-100"
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Right: "Start a Project" CTA + Mobile Menu Button */}
            <div className="flex shrink-0 items-center gap-2.5">
              <MagneticLink
                href="/contact"
                onClick={closeMenus}
                className="group hidden sm:inline-flex items-center gap-2 whitespace-nowrap rounded-xl bg-gradient-to-r from-[#0F2D6B] to-[#1D4ED8] px-4 py-2.5 text-[13px] font-semibold text-white shadow-sm shadow-blue-900/20 transition-all duration-200 hover:shadow-md hover:shadow-blue-800/25 active:scale-[0.98]"
              >
                <span>Start a Project</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
              </MagneticLink>

              <button
                type="button"
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileOpen}
                onClick={() =>
                  setMobileOpenPath((prev) => (prev === pathname ? null : pathname))
                }
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#0F172A] transition-colors hover:bg-[#F8FAFC] lg:hidden"
              >
                {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Full-Screen Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-white px-5 pb-8 pt-5 lg:hidden"
          >
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <BrandLogo compact onClick={closeMenus} />
              <button
                type="button"
                aria-label="Close navigation menu"
                onClick={closeMenus}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-[#F8FAFC] text-[#0F172A]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="mt-6 flex-1 space-y-2" aria-label="Mobile Navigation">
              {NAV_LINKS.map((item, idx) => {
                const active = isActive(item.href);
                const Icon = item.icon;

                if (item.hasDropdown === "services") {
                  return (
                    <motion.div
                      key={item.href}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.04 }}
                      className="rounded-2xl border border-slate-200 bg-[#F8FAFC]"
                    >
                      <div className="flex items-center justify-between">
                        <Link
                          href={item.href}
                          onClick={closeMenus}
                          className={`flex flex-1 items-center gap-3 px-4 py-3.5 text-lg font-bold ${
                            active ? "text-[#1D4ED8]" : "text-[#0F172A]"
                          }`}
                        >
                          <Icon className="h-5 w-5 text-[#1D4ED8]" />
                          <span>{item.label}</span>
                        </Link>
                        <button
                          type="button"
                          aria-label="Toggle services submenu"
                          aria-expanded={mobileServicesOpen}
                          onClick={() => setMobileServicesOpen((v) => !v)}
                          className="px-4 py-3.5 text-[#475569]"
                        >
                          <ChevronDown
                            className={`h-5 w-5 transition-transform duration-200 ${
                              mobileServicesOpen ? "rotate-180 text-[#1D4ED8]" : ""
                            }`}
                          />
                        </button>
                      </div>
                      {mobileServicesOpen && (
                        <div className="grid grid-cols-1 gap-1 border-t border-slate-200 px-3 py-2.5">
                          {SERVICES.map((service) => (
                            <Link
                              key={service.slug}
                              href={`/services/${service.slug}`}
                              onClick={closeMenus}
                              className="rounded-xl px-3 py-2 text-sm font-medium text-[#475569] hover:bg-white hover:text-[#1D4ED8]"
                            >
                              {service.title}
                            </Link>
                          ))}
                        </div>
                      )}
                    </motion.div>
                  );
                }

                return (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.04 }}
                  >
                    <Link
                      href={item.href}
                      onClick={closeMenus}
                      className={`flex items-center gap-3 rounded-2xl px-4 py-3.5 text-lg font-bold transition-colors ${
                        active
                          ? "border border-blue-200 bg-blue-50 text-[#1D4ED8]"
                          : "text-[#0F172A] hover:bg-[#F8FAFC]"
                      }`}
                    >
                      <Icon
                        className={`h-5 w-5 ${
                          active ? "text-[#1D4ED8]" : "text-[#64748B]"
                        }`}
                      />
                      <span>{item.label}</span>
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            <div className="mt-6 space-y-3 border-t border-slate-200 pt-5">
              <Link
                href="/contact"
                onClick={closeMenus}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#0F2D6B] to-[#1D4ED8] px-5 py-4 text-base font-bold text-white shadow-md"
              >
                <span>Start a Project</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={`mailto:${COMPANY.email}`}
                className="flex items-center justify-center gap-2 py-2 text-xs font-semibold text-[#475569] hover:text-[#1D4ED8]"
              >
                <Mail className="h-4 w-4 text-[#1D4ED8]" />
                <span>{COMPANY.email}</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
