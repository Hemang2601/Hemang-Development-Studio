"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  Send,
} from "lucide-react";
import {
  BUDGET_OPTIONS,
  contactSchema,
  SERVICE_OPTIONS,
  type ContactFormValues,
} from "@/lib/contact-schema";
import { COMPANY } from "@/data/company";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: Record<string, unknown>[];
  }
}

export function ContactForm({ defaultService = "" }: { defaultService?: string }) {
  const [submitState, setSubmitState] = useState<
    | { status: "idle" }
    | { status: "loading" }
    | { status: "success"; message: string }
    | { status: "error"; message: string; isConfigIssue?: boolean }
  >({ status: "idle" });

  const matchedService =
    SERVICE_OPTIONS.find(
      (opt) => opt.toLowerCase() === defaultService.toLowerCase()
    ) ?? "";

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      service: matchedService,
      budget: "",
      description: "",
      website: "",
    },
  });

  useEffect(() => {
    if (matchedService) {
      setValue("service", matchedService);
    }
  }, [matchedService, setValue]);

  const onSubmit = async (values: ContactFormValues) => {
    setSubmitState({ status: "loading" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const payload = (await response.json().catch(() => null)) as {
        ok?: boolean;
        message?: string;
        error?: string;
        code?: string;
      } | null;

      if (!response.ok || !payload?.ok) {
        setSubmitState({
          status: "error",
          message:
            payload?.error ||
            "We could not send your inquiry right now. Please try again or email us directly.",
          isConfigIssue: payload?.code === "EMAIL_NOT_CONFIGURED",
        });
        return;
      }

      // Track genuine verified conversion event if analytics is configured
      if (typeof window !== "undefined") {
        window.gtag?.("event", "hds_inquiry_submitted", {
          service_category: values.service,
        });
        window.dataLayer?.push({
          event: "hds_inquiry_submitted",
          service_category: values.service,
        });
      }

      setSubmitState({
        status: "success",
        message:
          payload.message ||
          "Your project message has been sent to HEMANG DEVELOPMENT STUDIO. We will review your note and reply soon.",
      });
      reset();
    } catch {
      setSubmitState({
        status: "error",
        message:
          "Network error while sending your message. Please check your internet connection or email us directly.",
      });
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_20px_50px_-18px_rgba(15,23,42,0.08)] sm:p-8"
    >
      {/* Hidden Honeypot Anti-Spam Field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {/* Name */}
        <div>
          <label
            htmlFor="contact-name"
            className="block text-xs font-bold uppercase tracking-wider text-slate-700"
          >
            Name <span className="text-rose-600">*</span>
          </label>
          <input
            id="contact-name"
            type="text"
            placeholder="Your full name"
            {...register("name")}
            aria-invalid={Boolean(errors.name)}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 transition-all focus:border-[#1D4ED8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/15"
          />
          {errors.name && (
            <p className="mt-1.5 text-xs font-medium text-rose-600">
              {errors.name.message}
            </p>
          )}
        </div>

        {/* Business Email */}
        <div>
          <label
            htmlFor="contact-email"
            className="block text-xs font-bold uppercase tracking-wider text-slate-700"
          >
            Business Email <span className="text-rose-600">*</span>
          </label>
          <input
            id="contact-email"
            type="email"
            placeholder="you@company.com"
            {...register("email")}
            aria-invalid={Boolean(errors.email)}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 transition-all focus:border-[#1D4ED8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/15"
          />
          {errors.email && (
            <p className="mt-1.5 text-xs font-medium text-rose-600">
              {errors.email.message}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {/* Company */}
        <div>
          <label
            htmlFor="contact-company"
            className="block text-xs font-bold uppercase tracking-wider text-slate-700"
          >
            Company <span className="text-rose-600">*</span>
          </label>
          <input
            id="contact-company"
            type="text"
            placeholder="Company or project name"
            {...register("company")}
            aria-invalid={Boolean(errors.company)}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 transition-all focus:border-[#1D4ED8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/15"
          />
          {errors.company && (
            <p className="mt-1.5 text-xs font-medium text-rose-600">
              {errors.company.message}
            </p>
          )}
        </div>

        {/* Service Required */}
        <div>
          <label
            htmlFor="contact-service"
            className="block text-xs font-bold uppercase tracking-wider text-slate-700"
          >
            Service Required <span className="text-rose-600">*</span>
          </label>
          <select
            id="contact-service"
            {...register("service")}
            aria-invalid={Boolean(errors.service)}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-sm text-slate-900 transition-all focus:border-[#1D4ED8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/15"
          >
            <option value="">Select a service...</option>
            {SERVICE_OPTIONS.map((service) => (
              <option key={service} value={service}>
                {service}
              </option>
            ))}
          </select>
          {errors.service && (
            <p className="mt-1.5 text-xs font-medium text-rose-600">
              {errors.service.message}
            </p>
          )}
        </div>
      </div>

      {/* Budget */}
      <div>
        <label
          htmlFor="contact-budget"
          className="block text-xs font-bold uppercase tracking-wider text-slate-700"
        >
          Estimated Budget <span className="text-rose-600">*</span>
        </label>
        <select
          id="contact-budget"
          {...register("budget")}
          aria-invalid={Boolean(errors.budget)}
          className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-sm text-slate-900 transition-all focus:border-[#1D4ED8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/15"
        >
          <option value="">Select estimated budget range...</option>
          {BUDGET_OPTIONS.map((budget) => (
            <option key={budget} value={budget}>
              {budget}
            </option>
          ))}
        </select>
        {errors.budget && (
          <p className="mt-1.5 text-xs font-medium text-rose-600">
            {errors.budget.message}
          </p>
        )}
      </div>

      {/* Project Description */}
      <div>
        <label
          htmlFor="contact-description"
          className="block text-xs font-bold uppercase tracking-wider text-slate-700"
        >
          Project Description <span className="text-rose-600">*</span>
        </label>
        <textarea
          id="contact-description"
          rows={5}
          placeholder="Tell us about your business goals, target users, main features, and preferred timeline..."
          {...register("description")}
          aria-invalid={Boolean(errors.description)}
          className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 transition-all focus:border-[#1D4ED8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/15"
        />
        {errors.description && (
          <p className="mt-1.5 text-xs font-medium text-rose-600">
            {errors.description.message}
          </p>
        )}
      </div>

      {/* Feedback Banner */}
      <AnimatePresence mode="wait">
        {submitState.status === "success" && (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.22 }}
            role="status"
            className="flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50/80 p-4 text-sm text-emerald-900"
          >
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
            <div>
              <p className="font-bold">Inquiry Delivered</p>
              <p className="mt-0.5 text-xs leading-relaxed text-emerald-800">
                {submitState.message}
              </p>
            </div>
          </motion.div>
        )}

        {submitState.status === "error" && (
          <motion.div
            key="error"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.22 }}
            role="alert"
            className="flex items-start gap-3 rounded-2xl border border-rose-200 bg-rose-50/80 p-4 text-sm text-rose-900"
          >
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
            <div className="space-y-2">
              <p className="font-bold">Unable to Send Inquiry</p>
              <p className="text-xs leading-relaxed text-rose-800">
                {submitState.message}
              </p>
              <a
                href={`mailto:${COMPANY.email}?subject=${encodeURIComponent(
                  "Project Inquiry — HEMANG DEVELOPMENT STUDIO"
                )}`}
                className="inline-flex items-center gap-1.5 rounded-lg border border-rose-200 bg-white px-3 py-1.5 text-xs font-bold text-rose-800 hover:bg-rose-100/60"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>Email {COMPANY.email} directly</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-slate-500">
          Direct delivery to{" "}
          <span className="font-semibold text-slate-700">{COMPANY.email}</span>
        </p>

        <button
          type="submit"
          disabled={submitState.status === "loading"}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0F2D6B] to-[#1D4ED8] px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-blue-900/20 transition-all hover:-translate-y-0.5 hover:shadow-lg active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70"
        >
          {submitState.status === "loading" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Sending Inquiry...</span>
            </>
          ) : (
            <>
              <span>Send Project Inquiry</span>
              <Send className="h-4 w-4" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
