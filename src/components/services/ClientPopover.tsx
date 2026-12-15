"use client";

import { ArrowUpRight, X } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Client } from "@/types";

interface ClientPopoverProps {
  client: Client;
  horizontalAlign: "left" | "right";
  verticalAlign: "bottom" | "top";
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}

export function ClientPopover({
  client,
  horizontalAlign,
  verticalAlign,
  onMouseEnter,
  onMouseLeave,
}: ClientPopoverProps) {
  return (
    <div
      role="region"
      aria-label={`${client.name} details`}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className={cn(
        "ma-popover-enter border-border-strong text-charcoal absolute z-30 w-[20rem] rounded-[var(--radius-control)] border bg-white p-5 shadow-xl",
        horizontalAlign === "left" ? "left-0" : "right-0",
        verticalAlign === "bottom" ? "top-[calc(100%+0.5rem)]" : "bottom-[calc(100%+0.5rem)]",
      )}
    >
      <div className="space-y-3">
        <div className="border-border flex items-start justify-between gap-2 border-b pb-3">
          <div>
            <p className="text-bronze font-mono text-[0.6875rem] tracking-[0.06em] uppercase">
              {client.industry}
            </p>
            <h3 className="font-display text-forest mt-0.5 text-[1.0625rem] leading-snug font-semibold">
              {client.name}
            </h3>
          </div>
          {client.website && (
            <a
              href={client.website}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit ${client.name} website`}
              className="border-border text-forest hover:border-forest inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[var(--radius-button)] border"
            >
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
        </div>

        <p className="text-muted text-[0.875rem] leading-relaxed">{client.description}</p>

        <div className="space-y-1.5 pt-1">
          <p className="text-muted font-mono text-[0.6875rem] tracking-[0.06em] uppercase">
            Services Provided
          </p>
          <ul className="flex flex-wrap gap-1.5" role="list">
            {client.servicesProvided.map((serviceName) => (
              <li
                key={serviceName}
                className="border-border bg-offwhite text-forest border px-2.5 py-1 font-mono text-[0.7rem]"
              >
                {serviceName}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

interface ClientSheetModalProps {
  client: Client | null;
  onClose: () => void;
}

export function ClientSheetModal({ client, onClose }: ClientSheetModalProps) {
  if (!client) return null;

  return (
    <div
      role="presentation"
      className="bg-forest/70 fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="client-sheet-heading"
        data-lenis-prevent
        className="ma-panel-enter border-border text-charcoal w-full max-w-lg rounded-t-[var(--radius-control)] border bg-white p-6 shadow-xl sm:rounded-[var(--radius-control)]"
      >
        <div className="border-border flex items-start justify-between gap-4 border-b pb-4">
          <div>
            <p className="text-bronze font-mono text-[0.72rem] tracking-[0.06em] uppercase">
              {client.industry}
            </p>
            <h3
              id="client-sheet-heading"
              className="font-display text-forest mt-1 text-[1.25rem] font-semibold"
            >
              {client.name}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close client information"
            autoFocus
            className="border-border text-charcoal hover:border-forest hover:bg-forest hover:text-offwhite inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-[var(--radius-button)] border"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-4 space-y-4">
          <p className="text-muted text-[0.95rem] leading-relaxed">{client.description}</p>

          <div className="border-border space-y-2 border-t pt-4">
            <p className="text-muted font-mono text-[0.72rem] tracking-[0.06em] uppercase">
              Services Provided by Modern-Arc
            </p>
            <ul className="flex flex-wrap gap-2" role="list">
              {client.servicesProvided.map((serviceName) => (
                <li
                  key={serviceName}
                  className="border-border bg-offwhite text-forest border px-3 py-1.5 font-mono text-[0.75rem]"
                >
                  {serviceName}
                </li>
              ))}
            </ul>
          </div>

          {client.website && (
            <div className="pt-2">
              <a
                href={client.website}
                target="_blank"
                rel="noopener noreferrer"
                className="text-forest hover:text-bronze inline-flex items-center gap-1.5 text-[0.875rem] font-medium underline underline-offset-4"
              >
                <span>Visit partner website</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
