import React from "react";
import { SITE_CONFIG } from "@/lib/site-config";

export function OrganizationStructuredData() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "NGO",
    name: SITE_CONFIG.foundation.name,
    alternateName: SITE_CONFIG.foundation.shortName,
    description: SITE_CONFIG.foundation.description,
    ...(SITE_CONFIG.foundation.websiteUrl
      ? {
          url: SITE_CONFIG.foundation.websiteUrl,
          logo: `${SITE_CONFIG.foundation.websiteUrl}/jcdf-logo-transparent.png`,
        }
      : {}),
    ...(SITE_CONFIG.contact.phone
      ? { telephone: SITE_CONFIG.contact.phone }
      : {}),
    ...(SITE_CONFIG.contact.email ? { email: SITE_CONFIG.contact.email } : {}),
    ...(Object.values(SITE_CONFIG.socialLinks).some(Boolean)
      ? { sameAs: Object.values(SITE_CONFIG.socialLinks).filter(Boolean) }
      : {}),
    address: {
      "@type": "PostalAddress",
      addressLocality: SITE_CONFIG.foundation.location,
      addressCountry: "PK",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function WebsiteStructuredData() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_CONFIG.foundation.name,
    ...(SITE_CONFIG.foundation.websiteUrl
      ? { url: SITE_CONFIG.foundation.websiteUrl }
      : {}),
    description: SITE_CONFIG.foundation.description,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
