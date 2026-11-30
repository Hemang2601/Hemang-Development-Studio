import type { Metadata } from "next";
import { COMPANY } from "@/data/company";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `Terms and Conditions governing use of the ${COMPANY.name} (${COMPANY.shortName}) website.`,
  alternates: {
    canonical: "/terms-and-conditions",
  },
};

export default function TermsPage() {
  return (
    <section className="bg-[#F8FAFC] py-14 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[{ label: "Terms & Conditions", href: "/terms-and-conditions" }]}
        />

        <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-xs sm:p-10 space-y-8">
          <div className="border-b border-slate-200 pb-6">
            <span className="text-xs font-bold uppercase tracking-widest text-[#1D4ED8]">
              Legal Information
            </span>
            <h1 className="mt-2 text-3xl font-extrabold text-[#0F172A] sm:text-4xl">
              Terms &amp; Conditions
            </h1>
            <p className="mt-2 text-sm text-[#64748B]">
              {COMPANY.name} ({COMPANY.shortName})
            </p>
          </div>

          <div className="space-y-6 text-sm leading-relaxed text-[#475569]">
            <section className="space-y-2">
              <h2 className="text-lg font-bold text-[#0F172A]">
                1. Website Purpose
              </h2>
              <p className="prose-justify">
                This website shares clear information about the software, web
                development, UI/UX design, and business automation services
                offered by {COMPANY.name}. Reading this website or submitting an
                inquiry does not create a formal service contract.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-[#0F172A]">
                2. Project Agreements
              </h2>
              <p className="prose-justify">
                All client projects, timelines, deliverables, ownership rights,
                and payment terms are agreed upon separately in written project
                proposals or contracts signed between {COMPANY.name} and the
                client.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-[#0F172A]">
                3. Brand &amp; Content Ownership
              </h2>
              <p className="prose-justify">
                The HDS brand mark, visual layouts, written text, and showcase
                designs on this website belong to {COMPANY.name}. Copying or
                reusing website content for commercial purposes without written
                permission is not allowed.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-[#0F172A]">
                4. Contact Information
              </h2>
              <p className="prose-justify">
                If you have questions about these terms or want to discuss a
                project, please email{" "}
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="font-semibold text-[#1D4ED8] hover:underline"
                >
                  {COMPANY.email}
                </a>
                .
              </p>
            </section>
          </div>
        </div>
      </div>
    </section>
  );
}
