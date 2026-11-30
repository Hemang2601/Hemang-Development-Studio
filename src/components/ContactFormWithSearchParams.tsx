"use client";

import { useSearchParams } from "next/navigation";
import { ContactForm } from "./ContactForm";

export function ContactFormWithSearchParams() {
  const searchParams = useSearchParams();
  const service = searchParams.get("service") ?? "";
  return <ContactForm defaultService={service} />;
}
