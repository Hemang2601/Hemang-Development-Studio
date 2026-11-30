import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Layers,
  ShieldAlert,
  Sparkles,
} from "lucide-react";
import { PORTFOLIO_PROJECTS } from "@/data/portfolio";
import { COMPANY } from "@/data/company";
import { ProjectMockup } from "@/components/ProjectMockup";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { MaskReveal } from "@/components/MotionPrimitives";

export function generateStaticParams() {
  return PORTFOLIO_PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PORTFOLIO_PROJECTS.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: `${project.title} — ${project.category}`,
    description: project.summary,
    alternates: {
      canonical: `/portfolio/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} | ${COMPANY.name}`,
      description: project.summary,
      url: `/portfolio/${project.slug}`,
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PORTFOLIO_PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || COMPANY.domain;
  const relatedProjects = PORTFOLIO_PROJECTS.filter((p) => p.slug !== project.slug).slice(0, 2);

  const projectSchema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    headline: project.subtitle,
    description: project.overview,
    url: `${baseUrl}/portfolio/${project.slug}`,
    genre: project.category,
    creator: {
      "@type": "Organization",
      name: COMPANY.name,
      url: baseUrl,
    },
  };

  return (
    <>
      <JsonLd data={projectSchema} />

      <section className="border-b border-slate-200 bg-pearl-radial py-14 sm:py-18">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "Portfolio", href: "/portfolio" },
              { label: project.title, href: `/portfolio/${project.slug}` },
            ]}
          />

          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1D4ED8] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Portfolio
          </Link>

          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-bold text-[#1D4ED8]">
              <Layers className="h-3.5 w-3.5" />
              {project.category}
            </span>
            <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-[#475569]">
              {project.badge}
            </span>
          </div>

          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-2 text-lg font-medium text-[#334155]">
            {project.subtitle}
          </p>

          <div className="mt-8">
            <MaskReveal>
              <ProjectMockup type={project.mockupType} large />
            </MaskReveal>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl space-y-12 px-4 sm:px-6 lg:px-8">
          {/* Overview & Tech Stack */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8 space-y-4">
              <h2 className="text-2xl font-extrabold text-[#0F172A]">
                Project Overview
              </h2>
              <p className="prose-justify text-base leading-relaxed text-[#475569]">
                {project.overview}
              </p>
              <div className="rounded-2xl border border-blue-200 bg-blue-50/50 p-4 text-xs leading-relaxed text-[#334155]">
                <strong className="font-bold text-[#0F2D6B]">Architecture Note: </strong>
                {project.architectureNotes}
              </div>
            </div>

            <div className="lg:col-span-4 rounded-3xl border border-slate-200 bg-[#F8FAFC] p-6">
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#0F172A]">
                Technologies Used
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#0F172A]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="mt-6 border-t border-slate-200 pt-5">
                <Link
                  href={`/contact?service=${encodeURIComponent(project.category)}`}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0F2D6B] to-[#1D4ED8] px-4 py-3 text-xs font-bold text-white shadow-sm hover:shadow-md"
                >
                  <span>Request Live Walkthrough</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* Challenges & Solutions */}
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="rounded-3xl border border-slate-200 bg-white p-7">
              <div className="flex items-center gap-2.5 text-[#0F172A]">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-amber-200 bg-amber-50 text-amber-700">
                  <ShieldAlert className="h-5 w-5" />
                </span>
                <h2 className="text-xl font-extrabold">Key Challenges</h2>
              </div>
              <ul className="mt-5 space-y-3">
                {project.challenges.map((challenge) => (
                  <li
                    key={challenge}
                    className="prose-justify text-sm leading-relaxed text-[#475569]"
                  >
                    • {challenge}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-[#F8FAFC] p-7">
              <div className="flex items-center gap-2.5 text-[#0F172A]">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-200 bg-blue-50 text-[#1D4ED8]">
                  <Sparkles className="h-5 w-5" />
                </span>
                <h2 className="text-xl font-extrabold">Engineering Solutions</h2>
              </div>
              <ul className="mt-5 space-y-3">
                {project.solutions.map((solution) => (
                  <li
                    key={solution}
                    className="prose-justify text-sm leading-relaxed text-[#334155]"
                  >
                    • {solution}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Key Features */}
          <div className="rounded-3xl border border-slate-200 bg-white p-7">
            <h2 className="text-xl font-extrabold text-[#0F172A]">
              Implemented Capabilities
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {project.keyFeatures.map((feature) => (
                <div
                  key={feature}
                  className="flex items-start gap-2.5 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4 text-sm text-[#334155]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8]" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Related Showcases */}
          <div className="border-t border-slate-200 pt-10">
            <h2 className="text-lg font-extrabold text-[#0F172A]">
              More Engineering Showcases
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {relatedProjects.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/portfolio/${rel.slug}`}
                  className="card-corporate group rounded-2xl p-5 text-left"
                >
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#1D4ED8]">
                    {rel.category}
                  </span>
                  <h3 className="mt-1 text-lg font-extrabold text-[#0F172A] group-hover:text-[#1D4ED8]">
                    {rel.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#475569]">
                    {rel.summary}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
