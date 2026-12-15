import { z } from "zod";
import type { EnquiryServiceOption } from "@/types";

export const ENQUIRY_SERVICE_OPTIONS: readonly EnquiryServiceOption[] = [
  "Manpower Supply",
  "Logistics",
  "Trading",
  "Contracting",
  "Transportation",
  "Multiple Services",
  "General Enquiry",
] as const;

export const enquirySchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(120, "Full name must be 120 characters or fewer."),
  companyName: z
    .string()
    .trim()
    .min(2, "Please enter your organisation or company name.")
    .max(160, "Company name must be 160 characters or fewer."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid business email address.")
    .max(180, "Email address must be 180 characters or fewer."),
  contactNumber: z
    .string()
    .trim()
    .min(6, "Please enter a valid contact number.")
    .max(30, "Contact number must be 30 characters or fewer.")
    .regex(
      /^[+\d][\d\s().-]{5,29}$/,
      "Use digits with an optional country code, spaces, parentheses, or hyphens.",
    ),
  service: z.enum(ENQUIRY_SERVICE_OPTIONS, {
    error: "Please select a service vertical or enquiry type.",
  }),
  message: z
    .string()
    .trim()
    .min(10, "Please describe your business requirements (at least 10 characters).")
    .max(3000, "Message must be 3,000 characters or fewer."),
  // Honeypot spam trap — bots fill hidden fields; genuine users leave it empty.
  website: z.string().max(200).optional(),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;
