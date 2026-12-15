"use client";

import { useEffect, useId, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, CheckCircle2, Info, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { company } from "@/data/company";
import { buildMailtoUrl, buildWhatsAppUrl } from "@/lib/contact";
import { cn } from "@/lib/utils";
import { ENQUIRY_SERVICE_OPTIONS, enquirySchema, type EnquiryInput } from "@/lib/validations";
import type { EnquiryServiceOption } from "@/types";

interface EnquiryFormProps {
  defaultService?: EnquiryServiceOption;
  isFormConfigured: boolean;
  surface?: "light" | "dark";
  onSuccessClose?: () => void;
  idPrefix?: string;
}

export function EnquiryForm({
  defaultService = "Manpower Supply",
  isFormConfigured,
  surface = "light",
  onSuccessClose,
  idPrefix = "enquiry",
}: EnquiryFormProps) {
  const formId = useId();
  const [submitState, setSubmitState] = useState<{
    status: "idle" | "success" | "error";
    message: string;
  }>({ status: "idle", message: "" });

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryInput>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      fullName: "",
      companyName: "",
      email: "",
      contactNumber: "",
      service: defaultService,
      message: "",
      website: "",
    },
  });

  useEffect(() => {
    setValue("service", defaultService);
  }, [defaultService, setValue]);

  const hostedEndpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT?.trim();
  const targetEndpoint = hostedEndpoint || "/api/enquiry";

  const onSubmit = async (data: EnquiryInput) => {
    if (!isFormConfigured || isSubmitting) return;
    setSubmitState({ status: "idle", message: "" });

    try {
      const response = await fetch(targetEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(data),
      });

      const payload = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        message?: string;
        fieldErrors?: Record<string, string>;
      };

      if (!response.ok || payload.ok === false) {
        if (payload.fieldErrors) {
          for (const [field, msg] of Object.entries(payload.fieldErrors)) {
            if (
              field === "fullName" ||
              field === "companyName" ||
              field === "email" ||
              field === "contactNumber" ||
              field === "service" ||
              field === "message"
            ) {
              setError(field, { type: "server", message: msg });
            }
          }
        }
        setSubmitState({
          status: "error",
          message:
            payload.message || "Your enquiry could not be submitted right now. Please try again.",
        });
        return;
      }

      setSubmitState({
        status: "success",
        message:
          payload.message || "Thank you. Your business enquiry has been received by Modern-Arc.",
      });
      reset({
        fullName: "",
        companyName: "",
        email: "",
        contactNumber: "",
        service: defaultService,
        message: "",
        website: "",
      });
    } catch {
      setSubmitState({
        status: "error",
        message: "A network error prevented delivery. Please check your connection and try again.",
      });
    }
  };

  const isDark = surface === "dark";
  const labelClasses = cn(
    "block font-mono text-[0.75rem] tracking-[0.04em] uppercase mb-1.5",
    isDark ? "text-steel" : "text-muted",
  );
  const inputClasses = cn(
    "w-full rounded-[var(--radius-control)] border px-3.5 py-2.5 text-[0.9375rem] font-sans transition-colors duration-150",
    isDark
      ? "bg-forest border-border-dark-strong text-offwhite placeholder:text-steel/60 focus:border-gold"
      : "bg-white border-border-strong text-charcoal placeholder:text-muted/60 focus:border-forest",
  );
  const errorClasses = cn(
    "mt-1.5 flex items-center gap-1.5 text-[0.8125rem]",
    isDark ? "text-[#f2a69f]" : "text-error",
  );

  const directEmailUrl = buildMailtoUrl(company.contact.email, defaultService);
  const directWhatsappUrl = buildWhatsAppUrl(company.contact.whatsapp, defaultService);

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-4"
      aria-label="Modern-Arc Business Enquiry Form"
    >
      {!isFormConfigured && (
        <div
          role="note"
          className={cn(
            "flex items-start gap-3 rounded-[var(--radius-control)] border p-4 text-[0.875rem] leading-relaxed",
            isDark
              ? "border-gold/40 bg-forest-elevated text-offwhite"
              : "border-bronze/35 bg-offwhite-deep text-charcoal",
          )}
        >
          <Info
            className={cn("mt-0.5 h-4 w-4 shrink-0", isDark ? "text-gold" : "text-bronze")}
            aria-hidden="true"
          />
          <div className="space-y-1.5">
            <p className="font-medium">Online form submission requires provider configuration.</p>
            <p className={isDark ? "text-steel" : "text-muted"}>
              To deliver enquiries directly to Modern-Arc&apos;s official inbox, configure{" "}
              <code className="font-mono text-[0.8125rem]">NEXT_PUBLIC_FORM_ENDPOINT</code> (for
              static hosting) or <code className="font-mono text-[0.8125rem]">RESEND_API_KEY</code>{" "}
              / <code className="font-mono text-[0.8125rem]">ENQUIRY_WEBHOOK_URL</code> as
              documented in <code className="font-mono text-[0.8125rem]">.env.example</code>.
            </p>
            {(directEmailUrl || directWhatsappUrl) && (
              <p className="flex flex-wrap gap-4 pt-1">
                {directEmailUrl && (
                  <a
                    href={directEmailUrl}
                    className="hover:text-gold font-medium underline underline-offset-4"
                  >
                    Email directly
                  </a>
                )}
                {directWhatsappUrl && (
                  <a
                    href={directWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-gold font-medium underline underline-offset-4"
                  >
                    Message via WhatsApp
                  </a>
                )}
              </p>
            )}
          </div>
        </div>
      )}

      {/* Honeypot field for spam protection */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor={`${idPrefix}-${formId}-website`}>Website</label>
        <input
          id={`${idPrefix}-${formId}-website`}
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`${idPrefix}-${formId}-fullName`} className={labelClasses}>
            Full name <span aria-hidden="true">*</span>
          </label>
          <input
            id={`${idPrefix}-${formId}-fullName`}
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? `${idPrefix}-${formId}-fullName-error` : undefined}
            className={inputClasses}
            {...register("fullName")}
          />
          {errors.fullName && (
            <p id={`${idPrefix}-${formId}-fullName-error`} className={errorClasses} role="alert">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.fullName.message}</span>
            </p>
          )}
        </div>

        <div>
          <label htmlFor={`${idPrefix}-${formId}-companyName`} className={labelClasses}>
            Company name <span aria-hidden="true">*</span>
          </label>
          <input
            id={`${idPrefix}-${formId}-companyName`}
            type="text"
            autoComplete="organization"
            placeholder="Organisation or company"
            aria-invalid={Boolean(errors.companyName)}
            aria-describedby={
              errors.companyName ? `${idPrefix}-${formId}-companyName-error` : undefined
            }
            className={inputClasses}
            {...register("companyName")}
          />
          {errors.companyName && (
            <p id={`${idPrefix}-${formId}-companyName-error`} className={errorClasses} role="alert">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.companyName.message}</span>
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`${idPrefix}-${formId}-email`} className={labelClasses}>
            Email address <span aria-hidden="true">*</span>
          </label>
          <input
            id={`${idPrefix}-${formId}-email`}
            type="email"
            autoComplete="email"
            placeholder="name@company.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? `${idPrefix}-${formId}-email-error` : undefined}
            className={inputClasses}
            {...register("email")}
          />
          {errors.email && (
            <p id={`${idPrefix}-${formId}-email-error`} className={errorClasses} role="alert">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.email.message}</span>
            </p>
          )}
        </div>

        <div>
          <label htmlFor={`${idPrefix}-${formId}-contactNumber`} className={labelClasses}>
            Contact number <span aria-hidden="true">*</span>
          </label>
          <input
            id={`${idPrefix}-${formId}-contactNumber`}
            type="tel"
            autoComplete="tel"
            placeholder="+00 000 000 0000"
            aria-invalid={Boolean(errors.contactNumber)}
            aria-describedby={
              errors.contactNumber ? `${idPrefix}-${formId}-contactNumber-error` : undefined
            }
            className={inputClasses}
            {...register("contactNumber")}
          />
          {errors.contactNumber && (
            <p
              id={`${idPrefix}-${formId}-contactNumber-error`}
              className={errorClasses}
              role="alert"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.contactNumber.message}</span>
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor={`${idPrefix}-${formId}-service`} className={labelClasses}>
          Service interested in <span aria-hidden="true">*</span>
        </label>
        <select
          id={`${idPrefix}-${formId}-service`}
          aria-invalid={Boolean(errors.service)}
          aria-describedby={errors.service ? `${idPrefix}-${formId}-service-error` : undefined}
          className={inputClasses}
          {...register("service")}
        >
          {ENQUIRY_SERVICE_OPTIONS.map((option) => (
            <option key={option} value={option} className="text-charcoal bg-white">
              {option}
            </option>
          ))}
        </select>
        {errors.service && (
          <p id={`${idPrefix}-${formId}-service-error`} className={errorClasses} role="alert">
            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{errors.service.message}</span>
          </p>
        )}
      </div>

      <div>
        <label htmlFor={`${idPrefix}-${formId}-message`} className={labelClasses}>
          Project or workforce requirements <span aria-hidden="true">*</span>
        </label>
        <textarea
          id={`${idPrefix}-${formId}-message`}
          rows={4}
          placeholder="Outline your operational scope, location, timeline, or workforce numbers..."
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? `${idPrefix}-${formId}-message-error` : undefined}
          className={cn(inputClasses, "min-h-[112px] resize-y")}
          {...register("message")}
        />
        {errors.message && (
          <p id={`${idPrefix}-${formId}-message-error`} className={errorClasses} role="alert">
            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{errors.message.message}</span>
          </p>
        )}
      </div>

      {submitState.status === "success" && (
        <div
          role="status"
          className="border-success/35 bg-success-bg text-success flex items-start gap-3 rounded-[var(--radius-control)] border p-4 text-[0.9rem]"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <div className="space-y-2">
            <p className="font-medium">{submitState.message}</p>
            {onSuccessClose && (
              <button
                type="button"
                onClick={onSuccessClose}
                className="text-[0.8125rem] font-medium underline underline-offset-4"
              >
                Close window
              </button>
            )}
          </div>
        </div>
      )}

      {submitState.status === "error" && (
        <div
          role="alert"
          className="border-error/35 bg-error-bg text-error flex items-start gap-3 rounded-[var(--radius-control)] border p-4 text-[0.9rem]"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <p className="font-medium">{submitState.message}</p>
        </div>
      )}

      <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <Button
          type="submit"
          variant={isDark ? "dark" : "primary"}
          size="lg"
          arrow={isSubmitting ? "none" : "right"}
          disabled={!isFormConfigured || isSubmitting}
          aria-disabled={!isFormConfigured || isSubmitting}
        >
          {isSubmitting ? (
            <span className="inline-flex items-center gap-2">
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Sending Enquiry...
            </span>
          ) : isFormConfigured ? (
            "Submit Business Enquiry"
          ) : (
            "Submission Pending Provider Setup"
          )}
        </Button>

        <p
          className={cn(
            "max-w-xs text-[0.75rem] leading-snug",
            isDark ? "text-steel" : "text-muted",
          )}
        >
          Privacy notice: Submitted contact details are used solely to review and respond to your
          corporate enquiry.
        </p>
      </div>
    </form>
  );
}
