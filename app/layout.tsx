import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { SITE_CONFIG } from "@/lib/site-config";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const publicWebsiteUrl = SITE_CONFIG.foundation.websiteUrl;

export const metadata: Metadata = {
  ...(publicWebsiteUrl ? { metadataBase: new URL(publicWebsiteUrl) } : {}),
  title: {
    default: SITE_CONFIG.foundation.name,
    template: `%s | ${SITE_CONFIG.foundation.name}`,
  },
  description: SITE_CONFIG.foundation.description,
  keywords: [
    SITE_CONFIG.foundation.name,
    "Ambulance Service",
    "Community Development",
    "Mansehra",
    "Pakistan",
  ],
  authors: [{ name: SITE_CONFIG.foundation.name }],
  openGraph: {
    title: SITE_CONFIG.foundation.name,
    description: SITE_CONFIG.foundation.description,
    type: "website",
    locale: "en_PK",
    siteName: SITE_CONFIG.foundation.name,
    ...(publicWebsiteUrl
      ? {
          images: [
            {
              url: "/jcdf-logo-transparent.png",
              width: 838,
              height: 768,
              alt: SITE_CONFIG.foundation.name,
            },
          ],
        }
      : {}),
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

import {
  OrganizationStructuredData,
  WebsiteStructuredData,
} from "@/components/common/StructuredData";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jakarta.variable} scroll-smooth`}
    >
      <head>
        <OrganizationStructuredData />
        <WebsiteStructuredData />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-background font-sans text-body text-body-md antialiased custom-pattern-bg">
        {children}
      </body>
    </html>
  );
}
