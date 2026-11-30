import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ScrollProgress } from "@/components/ScrollProgress";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { JsonLd } from "@/components/JsonLd";
import { AnalyticsScripts } from "@/components/AnalyticsScripts";
import { COMPANY } from "@/data/company";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || COMPANY.domain;
const gscToken = process.env.NEXT_PUBLIC_GSC_VERIFICATION?.trim();

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: `${COMPANY.name} | Corporate Software & Web Development Studio`,
    template: `%s | ${COMPANY.name}`,
  },
  description:
    "HEMANG DEVELOPMENT STUDIO (HDS) is a software and web development studio building custom software, web applications, SaaS products, and digital solutions.",
  keywords: [
    "HEMANG DEVELOPMENT STUDIO",
    "HDS",
    "Custom Software Development",
    "Web Application Development",
    "Website Development",
    "SaaS Product Development",
    "UI/UX Design",
    "Business Automation Solutions",
  ],
  alternates: {
    canonical: "/",
  },
  verification: gscToken ? { google: gscToken } : undefined,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: baseUrl,
    siteName: COMPANY.name,
    title: `${COMPANY.name} — ${COMPANY.tagline}`,
    description: COMPANY.positioning,
    images: [
      {
        url: "/images/hds-architecture.jpg",
        width: 1200,
        height: 675,
        alt: "HEMANG DEVELOPMENT STUDIO — Software Engineering Architecture",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${COMPANY.name} | Software & Web Development`,
    description: COMPANY.positioning,
    images: ["/images/hds-architecture.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: COMPANY.name,
    alternateName: COMPANY.shortName,
    url: baseUrl,
    logo: `${baseUrl}/icon.svg`,
    email: COMPANY.email,
    slogan: COMPANY.tagline,
    description: COMPANY.positioning,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: COMPANY.email,
      availableLanguage: ["English"],
    },
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: COMPANY.name,
    alternateName: COMPANY.shortName,
    url: baseUrl,
  };

  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${inter.variable} ${jetbrains.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#0F172A]">
        <JsonLd data={organizationSchema} />
        <JsonLd data={websiteSchema} />
        <AnalyticsScripts />
        <SmoothScrollProvider />
        <ScrollProgress />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
