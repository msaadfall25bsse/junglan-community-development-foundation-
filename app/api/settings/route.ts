import { NextRequest } from "next/server";
import { getSiteSettings, updateSiteSettings } from "@/lib/services";
import { apiSuccess, handleApiError } from "@/lib/api";
import { getCurrentUser, requireAdmin } from "@/lib/auth/server-auth";

const PUBLIC_SETTING_KEYS = [
  "appName", "ambulanceHotline", "whatsappNumber", "supportEmail",
  "officeAddress", "aboutHeading", "aboutOriginStory", "missionStatement",
  "visionStatement", "donationNotes", "patientsServed", "familiesAssisted",
  "treesPlanted", "activeAmbulancesCount",
] as const;

export async function GET() {
  try {
    const settings: Record<string, unknown> = await getSiteSettings();
    const user = await getCurrentUser();
    if (user?.role === "ADMIN") {
      return apiSuccess(settings);
    }
    // Public view: never expose bank/IBAN/Raast or arbitrary saved keys.
    const publicSettings: Record<string, unknown> = {};
    for (const key of PUBLIC_SETTING_KEYS) {
      if (key in settings) publicSettings[key] = settings[key];
    }
    return apiSuccess(publicSettings);
  } catch (error) {
    return handleApiError(error);
  }
}

export async function PATCH(req: NextRequest) {
  try {
    await requireAdmin();
    const body = await req.json();
    const updated = await updateSiteSettings(body);
    return apiSuccess(updated, "Foundation settings updated successfully.");
  } catch (error) {
    return handleApiError(error);
  }
}
