"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { HeartHandshake, Menu, PhoneCall, X } from "lucide-react";
import { Logo } from "@/components/common/Logo";
import { SITE_CONFIG } from "@/lib/site-config";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Our Work", href: "/our-work" },
  { label: "Ambulance", href: "/ambulance-service" },
  { label: "Agriculture", href: "/agriculture" },
  { label: "Impact", href: "/impact" },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const emergencyHref = SITE_CONFIG.contact.emergencyNumber
    ? `tel:${SITE_CONFIG.contact.emergencyNumber}`
    : "/ambulance-service";

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 h-[60px] border-b border-border bg-surface shadow-sm">
      <div className="mx-auto flex h-full max-w-[1280px] items-center justify-between gap-2 px-3 sm:px-5 lg:px-6">
        <div className="flex min-w-0 shrink-0 items-center gap-2">
          <Logo variant="iconOnly" />
        </div>

        <nav aria-label="Main navigation" className="hidden items-center gap-0.5 lg:flex">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`inline-flex min-h-11 items-center rounded-lg px-2 text-xs font-semibold transition-colors xl:px-2.5 ${
                isActive(item.href)
                  ? "bg-light-green text-primary"
                  : "text-body hover:bg-light-green hover:text-primary"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <Link
            href={emergencyHref}
            aria-label="Emergency ambulance service"
            className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl bg-emergency px-2.5 text-xs font-bold text-white transition-colors hover:bg-emergency-hover sm:px-3"
            onClick={() => setMobileMenuOpen(false)}
          >
            <PhoneCall aria-hidden="true" className="h-4 w-4" />
            <span className="hidden sm:inline">Emergency</span>
          </Link>
          <Link
            href="/donate"
            aria-label="Donate to JANGLAN Community Development Foundation"
            className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl bg-emergency px-2.5 text-xs font-bold text-white transition-colors hover:bg-emergency-hover sm:px-3"
            onClick={() => setMobileMenuOpen(false)}
          >
            <HeartHandshake aria-hidden="true" className="h-4 w-4" />
            <span className="hidden sm:inline">Donate</span>
          </Link>
          <button
            type="button"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border text-heading transition-colors hover:bg-light-green lg:hidden"
            onClick={() => setMobileMenuOpen((open) => !open)}
          >
            {mobileMenuOpen ? (
              <X aria-hidden="true" className="h-5 w-5" />
            ) : (
              <Menu aria-hidden="true" className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="absolute inset-x-0 top-full border-b border-border bg-surface p-3 shadow-lg lg:hidden"
        >
          <div className="mx-auto flex max-w-[1280px] flex-col gap-1 sm:px-2">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={`flex min-h-11 items-center rounded-lg px-3 text-sm font-semibold ${
                  isActive(item.href)
                    ? "bg-light-green text-primary"
                    : "text-body hover:bg-light-green hover:text-primary"
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}

export default Header;
