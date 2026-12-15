"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, Menu } from "lucide-react";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { useEnquiry } from "@/components/contact/EnquiryContext";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Container } from "@/components/ui/Container";
import { primaryNavigation } from "@/data/navigation";
import { services } from "@/data/services";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [isScrolled, setIsScrolled] = useState(false);
  const [hoverPath, setHoverPath] = useState<string | null>(null);
  const [pinnedPath, setPinnedPath] = useState<string | null>(null);
  const [mobileMenuPath, setMobileMenuPath] = useState<string | null>(null);

  const isServicesOpen = hoverPath === pathname || pinnedPath === pathname;
  const isMobileOpen = mobileMenuPath === pathname;

  const { openEnquiryModal, activePageService } = useEnquiry();
  const dropdownTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const dropdownContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 44);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && isServicesOpen) {
        setHoverPath(null);
        setPinnedPath(null);
      }
    };
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        dropdownContainerRef.current &&
        event.target instanceof Node &&
        !dropdownContainerRef.current.contains(event.target)
      ) {
        setHoverPath(null);
        setPinnedPath(null);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleOutsideClick);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, [isServicesOpen]);

  const isTransparentDarkHero = isHome && !isScrolled;

  const openServicesHover = () => {
    if (dropdownTimerRef.current) {
      clearTimeout(dropdownTimerRef.current);
      dropdownTimerRef.current = null;
    }
    setHoverPath(pathname);
  };

  const closeServicesHoverSoon = () => {
    dropdownTimerRef.current = setTimeout(() => {
      setHoverPath(null);
    }, 140);
  };

  const closeAllServicesMenus = () => {
    setHoverPath(null);
    setPinnedPath(null);
  };

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-30 w-full transition-[background-color,border-color,color] duration-300",
          isTransparentDarkHero
            ? "border-border-dark bg-forest text-offwhite border-b"
            : "border-border bg-offwhite/96 text-charcoal border-b backdrop-blur-sm",
        )}
      >
        <Container className="flex h-[var(--header-height)] items-center justify-between gap-6">
          <BrandLogo variant={isTransparentDarkHero ? "light" : "dark"} />

          <nav aria-label="Primary navigation" className="hidden items-center gap-8 lg:flex">
            {primaryNavigation.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : item.href === "/#contact"
                    ? false
                    : pathname.startsWith(item.href);

              if (item.hasDropdown) {
                return (
                  <div
                    key={item.href}
                    ref={dropdownContainerRef}
                    className="relative"
                    onMouseEnter={openServicesHover}
                    onMouseLeave={closeServicesHoverSoon}
                  >
                    <div className="flex items-center gap-1">
                      <Link
                        href={item.href}
                        data-active={isActive}
                        className={cn(
                          "ma-link-underline py-1 font-sans text-[0.9375rem] font-medium transition-colors",
                          isTransparentDarkHero
                            ? isActive
                              ? "text-gold"
                              : "text-offwhite hover:text-gold"
                            : isActive
                              ? "text-forest"
                              : "text-charcoal hover:text-forest",
                        )}
                      >
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        aria-label="Toggle service divisions menu"
                        aria-expanded={isServicesOpen}
                        aria-controls="header-services-dropdown"
                        onClick={() => {
                          if (pinnedPath === pathname) {
                            closeAllServicesMenus();
                          } else {
                            setPinnedPath(pathname);
                          }
                        }}
                        className={cn(
                          "inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-[var(--radius-button)] transition-colors",
                          isTransparentDarkHero
                            ? "text-steel hover:text-gold"
                            : "text-muted hover:text-forest",
                        )}
                      >
                        <ChevronDown
                          className={cn(
                            "h-3.5 w-3.5 transition-transform duration-200",
                            isServicesOpen && "rotate-180",
                          )}
                          aria-hidden="true"
                        />
                      </button>
                    </div>

                    {isServicesOpen && (
                      <div
                        id="header-services-dropdown"
                        className="ma-popover-enter border-border text-charcoal absolute top-full left-0 mt-3 w-[22rem] rounded-[var(--radius-control)] border bg-white p-2 shadow-lg"
                      >
                        <div className="border-border flex items-center justify-between border-b px-3 py-2">
                          <span className="text-muted font-mono text-[0.6875rem] tracking-[0.08em] uppercase">
                            Business Verticals
                          </span>
                          <Link
                            href="/services"
                            onClick={closeAllServicesMenus}
                            className="text-bronze font-mono text-[0.6875rem] hover:underline"
                          >
                            View all
                          </Link>
                        </div>
                        <ul className="py-1" role="list">
                          {services.map((service) => (
                            <li key={service.id}>
                              <Link
                                href={`/services#${service.id}`}
                                onClick={closeAllServicesMenus}
                                className="group hover:bg-offwhite flex items-center justify-between rounded-[var(--radius-button)] px-3 py-2.5 transition-colors"
                              >
                                <span className="flex items-baseline gap-3">
                                  <span className="text-bronze font-mono text-[0.75rem] tabular-nums">
                                    {service.index}
                                  </span>
                                  <span>
                                    <span className="text-forest block text-[0.875rem] font-medium">
                                      {service.name}
                                    </span>
                                    <span className="text-muted block text-[0.75rem]">
                                      {service.isPrimary ? "Primary vertical" : service.shortTitle}
                                    </span>
                                  </span>
                                </span>
                                <ArrowRight
                                  className="text-muted group-hover:text-forest h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                                  aria-hidden="true"
                                />
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  data-active={isActive}
                  className={cn(
                    "ma-link-underline py-1 font-sans text-[0.9375rem] font-medium transition-colors",
                    isTransparentDarkHero
                      ? isActive
                        ? "text-gold"
                        : "text-offwhite hover:text-gold"
                      : isActive
                        ? "text-forest"
                        : "text-charcoal hover:text-forest",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => openEnquiryModal(activePageService ?? "Manpower Supply")}
              className={cn(
                "group hidden h-10 cursor-pointer items-center gap-2 rounded-[var(--radius-button)] border px-4 font-sans text-[0.875rem] font-medium transition-colors duration-200 sm:inline-flex",
                isTransparentDarkHero
                  ? "border-gold bg-gold text-forest hover:bg-gold-hover hover:border-gold-hover"
                  : "border-forest bg-forest text-offwhite hover:bg-forest-elevated",
              )}
            >
              <span>Enquire</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </button>

            <button
              ref={menuButtonRef}
              type="button"
              aria-label="Open navigation menu"
              aria-expanded={isMobileOpen}
              aria-controls="mobile-navigation-drawer"
              onClick={() => setMobileMenuPath(pathname)}
              className={cn(
                "inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-[var(--radius-button)] border transition-colors lg:hidden",
                isTransparentDarkHero
                  ? "border-border-dark-strong text-offwhite hover:border-gold"
                  : "border-border-strong text-forest hover:border-forest",
              )}
            >
              <Menu className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>
        </Container>
      </header>

      <MobileMenu
        isOpen={isMobileOpen}
        onClose={() => {
          setMobileMenuPath(null);
          requestAnimationFrame(() => menuButtonRef.current?.focus());
        }}
      />
    </>
  );
}
