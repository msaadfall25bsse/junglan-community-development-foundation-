import React from "react";
import { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `Field Data Entry Operations | ${SITE_CONFIG.foundation.name}`,
  description: "Operational logging desk for ambulance dispatches, fuel vouchers, and patient records.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function DataEntryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
