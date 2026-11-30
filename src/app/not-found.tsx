import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[65vh] items-center justify-center bg-pearl-radial px-4 py-20">
      <div className="max-w-md space-y-5 text-center">
        <span className="inline-block rounded-full border border-slate-200 bg-white px-4 py-1 text-xs font-bold uppercase tracking-widest text-[#1D4ED8]">
          404 — Page Not Found
        </span>
        <h1 className="text-3xl font-extrabold text-[#0F172A] sm:text-4xl">
          We couldn&apos;t find that page.
        </h1>
        <p className="text-sm leading-relaxed text-[#475569]">
          The page you requested may have moved or does not exist. Use the link
          below to return to HEMANG DEVELOPMENT STUDIO.
        </p>
        <div className="pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#0F2D6B] to-[#1D4ED8] px-5 py-3 text-sm font-semibold text-white shadow-sm hover:shadow-md"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Home</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
