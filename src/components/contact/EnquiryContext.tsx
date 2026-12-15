"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import { services } from "@/data/services";
import { useServiceHash } from "@/hooks/useServiceHash";
import type { EnquiryServiceOption } from "@/types";

interface EnquiryContextValue {
  isModalOpen: boolean;
  selectedService: EnquiryServiceOption;
  activePageService: EnquiryServiceOption | undefined;
  isFormConfigured: boolean;
  openEnquiryModal: (service?: EnquiryServiceOption) => void;
  closeEnquiryModal: () => void;
}

const EnquiryContext = createContext<EnquiryContextValue | null>(null);

interface EnquiryProviderProps {
  children: ReactNode;
  isFormConfigured: boolean;
}

export function EnquiryProvider({ children, isFormConfigured }: EnquiryProviderProps) {
  const pathname = usePathname();
  const serviceHash = useServiceHash();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<EnquiryServiceOption>("Manpower Supply");
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const activePageService: EnquiryServiceOption | undefined =
    pathname === "/services"
      ? services.find((item) => item.id === serviceHash)?.enquiryLabel
      : undefined;

  const openEnquiryModal = useCallback((service?: EnquiryServiceOption) => {
    if (typeof document !== "undefined" && document.activeElement instanceof HTMLElement) {
      previousFocusRef.current = document.activeElement;
    }
    if (service) {
      setSelectedService(service);
    }
    setIsModalOpen(true);
  }, []);

  const closeEnquiryModal = useCallback(() => {
    setIsModalOpen(false);
    const prev = previousFocusRef.current;
    previousFocusRef.current = null;
    if (prev && typeof prev.focus === "function") {
      requestAnimationFrame(() => prev.focus());
    }
  }, []);

  useEffect(() => {
    if (!isModalOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isModalOpen]);

  return (
    <EnquiryContext.Provider
      value={{
        isModalOpen,
        selectedService,
        activePageService,
        isFormConfigured,
        openEnquiryModal,
        closeEnquiryModal,
      }}
    >
      {children}
    </EnquiryContext.Provider>
  );
}

export function useEnquiry(): EnquiryContextValue {
  const context = useContext(EnquiryContext);
  if (!context) {
    throw new Error("useEnquiry must be used within an EnquiryProvider");
  }
  return context;
}
