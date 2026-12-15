"use client";

import { useSyncExternalStore } from "react";
import { services } from "@/data/services";
import type { ServiceId } from "@/types";

const SERVICE_HASH_EVENT = "modernarc:servicehash";
const VALID_IDS = new Set<ServiceId>(services.map((s) => s.id));

export function parseHashToServiceId(hash: string): ServiceId | null {
  const cleaned = hash.replace(/^#/, "").trim().toLowerCase() as ServiceId;
  return VALID_IDS.has(cleaned) ? cleaned : null;
}

function subscribe(callback: () => void): () => void {
  window.addEventListener("hashchange", callback);
  window.addEventListener("popstate", callback);
  window.addEventListener(SERVICE_HASH_EVENT, callback);
  return () => {
    window.removeEventListener("hashchange", callback);
    window.removeEventListener("popstate", callback);
    window.removeEventListener(SERVICE_HASH_EVENT, callback);
  };
}

function getSnapshot(): ServiceId {
  return parseHashToServiceId(window.location.hash) ?? "manpower";
}

function getServerSnapshot(): ServiceId {
  return "manpower";
}

export function useServiceHash(): ServiceId {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function navigateToServiceHash(id: ServiceId): void {
  if (typeof window === "undefined") return;
  const nextHash = `#${id}`;
  if (window.location.hash !== nextHash) {
    window.history.pushState({ serviceId: id }, "", nextHash);
    window.dispatchEvent(new Event(SERVICE_HASH_EVENT));
  }
}
