export const SITE_CONFIG = {
  foundation: {
    name: "JANGLAN COMMUNITY DEVELOPMENT FOUNDATION",
    shortName: "JANGLAN",
    description:
      "Ambulance and community services in Mansehra, Pakistan.",
    location: "Mansehra, Pakistan",
    // TODO: Add the verified production website URL.
    websiteUrl: "",
  },
  contact: {
    // TODO: Add foundation-approved phone, emergency number, and email.
    phone: "",
    emergencyNumber: "",
    email: "",
  },
  socialLinks: {
    // TODO: Add verified foundation-owned social profile URLs.
    facebook: "",
    instagram: "",
    tiktok: "",
  },
  bankDetails: {
    // TODO: Add verified donation account details and receipt/Zakat notes.
    iban: "",
    accountTitle: "",
    receiptNote: "",
    zakatNote: "",
  },
  // TODO: Add only impact figures verified against foundation records.
  verifiedStats: [] as readonly { label: string; value: string | number }[],
  developerCredit: {
    name: "Muhammad Saad",
    whatsapp: "+923158960026",
  },
} as const;
