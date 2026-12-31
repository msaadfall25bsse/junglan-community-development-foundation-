import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { Logo } from "@/components/common/Logo";
import { SITE_CONFIG } from "@/lib/site-config";

const QUICK_LINKS = [
  { label: "About us", href: "/about" },
  { label: "Our work", href: "/our-work" },
  { label: "Ambulance service", href: "/ambulance-service" },
  { label: "Agriculture", href: "/agriculture" },
  { label: "Impact", href: "/impact" },
  { label: "Donate", href: "/donate" },
];

const LEGAL_LINKS = [
  { label: "Privacy policy", href: "/privacy-policy" },
  { label: "Terms of operations", href: "/terms-of-operations" },
  { label: "SECP filings", href: "/secp-filings" },
];

const SOCIAL_LINKS = [
  { label: "Facebook", href: SITE_CONFIG.socialLinks.facebook },
  { label: "Instagram", href: SITE_CONFIG.socialLinks.instagram },
  { label: "TikTok", href: SITE_CONFIG.socialLinks.tiktok },
].filter((social) => social.href);

export function Footer() {
  const whatsappDigits = SITE_CONFIG.developerCredit.whatsapp.replace(/\D/g, "");

  return (
    <footer className="bg-dark-green text-white">
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-10 px-4 py-10 sm:grid-cols-2 sm:px-6 lg:grid-cols-[1.4fr_1fr_1fr] lg:px-8 lg:py-12">
        <div className="space-y-4 sm:col-span-2 lg:col-span-1">
          <Logo variant="full" className="w-fit transition-opacity hover:opacity-90" />
          <p className="max-w-md text-sm leading-7 text-white/80">
            {SITE_CONFIG.foundation.description}
          </p>
        </div>

        <nav aria-label="Footer quick links">
          <h2 className="mb-3 text-sm font-bold text-white">Quick links</h2>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-1 sm:grid-cols-1">
            {QUICK_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="inline-flex min-h-10 items-center text-sm text-white/75 transition-colors hover:text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="mb-3 text-sm font-bold text-white">Contact</h2>
          <p className="text-sm leading-6 text-white/75">
            {SITE_CONFIG.foundation.location}
          </p>
          {SITE_CONFIG.contact.phone && (
            <a
              className="mt-1 inline-flex min-h-11 items-center text-sm text-white/75 transition-colors hover:text-white"
              href={`tel:${SITE_CONFIG.contact.phone}`}
            >
              {SITE_CONFIG.contact.phone}
            </a>
          )}
          {SITE_CONFIG.contact.email && (
            <a
              className="mt-1 inline-flex min-h-11 items-center break-all text-sm text-white/75 transition-colors hover:text-white"
              href={`mailto:${SITE_CONFIG.contact.email}`}
            >
              {SITE_CONFIG.contact.email}
            </a>
          )}
          {SOCIAL_LINKS.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-10 items-center text-sm text-white/75 transition-colors hover:text-white"
                >
                  {social.label}
                </a>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-[1280px] flex-col items-center gap-4 px-4 py-5 text-center sm:px-6 md:flex-row md:justify-between md:text-left lg:px-8">
          <p className="text-xs leading-5 text-white/65">
            © {new Date().getFullYear()} {SITE_CONFIG.foundation.name}. All
            rights reserved.
          </p>
          <nav
            aria-label="Legal links"
            className="flex flex-wrap justify-center gap-x-4 gap-y-1"
          >
            {LEGAL_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="inline-flex min-h-10 items-center text-xs text-white/70 transition-colors hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1280px] flex-col items-center justify-between gap-2 px-4 py-4 text-center sm:px-6 sm:flex-row sm:text-left lg:px-8">
          <p className="text-sm text-white/80">
            Presented by:{" "}
            <span className="font-semibold text-white">
              {SITE_CONFIG.developerCredit.name}
            </span>
          </p>
          <a
            href={`https://wa.me/${whatsappDigits}`}
            target="_blank"
            rel="noreferrer"
            aria-label={`WhatsApp ${SITE_CONFIG.developerCredit.name} at ${SITE_CONFIG.developerCredit.whatsapp}`}
            className="inline-flex min-h-11 items-center gap-2 rounded-xl px-2 text-sm text-white/80 transition-colors hover:text-white"
          >
            <MessageCircle aria-hidden="true" className="h-4 w-4" />
            <span>WhatsApp: {SITE_CONFIG.developerCredit.whatsapp}</span>
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
