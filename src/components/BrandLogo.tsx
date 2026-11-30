"use client";

import Link from "next/link";

export type LogoVariant = "default" | "white" | "transparent";

interface MonogramProps {
  size?: number;
  variant?: LogoVariant;
  animated?: boolean;
  className?: string;
}

/**
 * Custom architectural HDS Monogram:
 * Precision chamfered octagonal frame housing interlocking geometric
 * H-pillar, D-arch, and precision nexus node in corporate navy & royal blue.
 */
export function HdsMonogram({
  size = 40,
  variant = "default",
  animated = false,
  className = "",
}: MonogramProps) {
  const isWhite = variant === "white";
  const isTransparent = variant === "transparent";

  const frameFill = isWhite
    ? "rgba(255,255,255,0.12)"
    : isTransparent
      ? "transparent"
      : "url(#hdsFrameGrad)";

  const frameStroke = isWhite
    ? "rgba(255,255,255,0.55)"
    : isTransparent
      ? "#1D4ED8"
      : "none";

  const primaryStroke = isTransparent ? "#0F172A" : "#FFFFFF";
  const accentFill = isTransparent ? "#1D4ED8" : "#FFFFFF";
  const secondaryStroke = isTransparent
    ? "#1D4ED8"
    : isWhite
      ? "rgba(255,255,255,0.9)"
      : "rgba(255,255,255,0.94)";

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient
          id="hdsFrameGrad"
          x1="4"
          y1="4"
          x2="44"
          y2="44"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#0F2D6B" />
          <stop offset="58%" stopColor="#1D4ED8" />
          <stop offset="100%" stopColor="#0284C7" />
        </linearGradient>
      </defs>

      <path
        d="M14 4H34L44 14V34L34 44H14L4 34V14L14 4Z"
        fill={frameFill}
        stroke={frameStroke}
        strokeWidth={isTransparent || isWhite ? "2" : "0"}
      />

      <path
        d="M16 9H32L39 16V32L32 39H16L9 32V16L16 9Z"
        stroke={isTransparent ? "rgba(29,78,216,0.22)" : "rgba(255,255,255,0.2)"}
        strokeWidth="1"
      />

      <path
        d="M14.5 15V33"
        stroke={primaryStroke}
        strokeWidth="3.2"
        strokeLinecap="round"
        pathLength={100}
        className={animated ? "hds-draw-stroke" : undefined}
      />
      <path
        d="M14.5 24H25.5"
        stroke={primaryStroke}
        strokeWidth="3.2"
        strokeLinecap="round"
        pathLength={100}
        className={animated ? "hds-draw-stroke-delay-1" : undefined}
      />
      <path
        d="M22.5 15H26.8C31.6 15 34.5 18.4 34.5 24C34.5 29.6 31.6 33 26.8 33H22.5V15Z"
        stroke={secondaryStroke}
        strokeWidth="2.9"
        strokeLinejoin="round"
        pathLength={100}
        className={animated ? "hds-draw-stroke-delay-2" : undefined}
      />

      <circle cx="22.5" cy="24" r="2.3" fill={accentFill} />
    </svg>
  );
}

interface BrandLogoProps {
  compact?: boolean;
  href?: string;
  variant?: LogoVariant;
  onClick?: () => void;
}

export function BrandLogo({
  compact = false,
  href = "/",
  variant = "default",
  onClick,
}: BrandLogoProps) {
  const isWhite = variant === "white";

  return (
    <Link
      href={href}
      onClick={onClick}
      className="group inline-flex shrink-0 items-center gap-2.5 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2"
      aria-label="HDS — HEMANG DEVELOPMENT STUDIO Home"
    >
      <span className="relative flex shrink-0 items-center justify-center transition-transform duration-300 group-hover:scale-105">
        <HdsMonogram size={38} variant={variant} />
      </span>

      <span className="flex items-center gap-2 whitespace-nowrap">
        <span
          className={`text-sm font-extrabold tracking-tight sm:text-[15px] ${
            isWhite ? "text-white" : "text-[#0F172A]"
          }`}
        >
          HDS
        </span>
        {!compact && (
          <>
            <span
              className={`hidden font-light select-none sm:inline-block ${
                isWhite ? "text-white/40" : "text-slate-300"
              }`}
              aria-hidden="true"
            >
              |
            </span>
            <span
              className={`hidden text-[11px] font-bold tracking-[0.09em] sm:inline-block xl:text-[12px] ${
                isWhite ? "text-white/90" : "text-[#334155]"
              }`}
            >
              HEMANG DEVELOPMENT STUDIO
            </span>
          </>
        )}
      </span>
    </Link>
  );
}
