import { z } from "zod";

export const SERVICE_OPTIONS = [
  "Custom Software Development",
  "Website Development",
  "Web Application Development",
  "Mobile Application Development",
  "AI & Intelligent Solutions",
  "SaaS Product Development",
  "UI/UX Design",
  "E-Commerce Development",
  "API & Backend Development",
  "Business Automation Solutions",
] as const;

export const BUDGET_OPTIONS = [
  "Under $2,500",
  "$2,500 – $5,000",
  "$5,000 – $15,000",
  "$15,000 – $30,000",
  "$30,000+",
  "To Be Discussed",
] as const;

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(100, "Name cannot exceed 100 characters."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid business email address.")
    .max(160, "Email cannot exceed 160 characters."),
  company: z
    .string()
    .trim()
    .min(2, "Please enter your company or project name.")
    .max(120, "Company name cannot exceed 120 characters."),
  service: z
    .string()
    .trim()
    .min(2, "Please select the service you require.")
    .max(100, "Service name is too long."),
  budget: z
    .string()
    .trim()
    .min(2, "Please select an estimated budget range.")
    .max(60, "Budget selection is too long."),
  description: z
    .string()
    .trim()
    .min(20, "Please share at least 20 characters describing your project goals and needs.")
    .max(3000, "Project description cannot exceed 3,000 characters."),
  website: z.string().max(120).optional(),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
