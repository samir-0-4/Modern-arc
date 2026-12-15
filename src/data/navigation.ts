import type { NavItem } from "@/types";

export const primaryNavigation: NavItem[] = [
  {
    index: "01",
    label: "Home",
    href: "/",
  },
  {
    index: "02",
    label: "Services",
    href: "/services",
    hasDropdown: true,
  },
  {
    index: "03",
    label: "About Us",
    href: "/about",
  },
  {
    index: "04",
    label: "Contact Us",
    href: "/#contact",
  },
];
