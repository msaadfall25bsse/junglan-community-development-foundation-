import React from "react";
import { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `Admin Governance & Operations | ${SITE_CONFIG.foundation.name}`,
  description: "Executive administrative dashboard for foundation management and oversight.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
