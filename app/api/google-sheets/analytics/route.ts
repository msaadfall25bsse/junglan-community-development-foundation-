import { NextResponse } from "next/server";
import { getGoogleSheetAnalytics } from "@/lib/google-sheets";
import { requireAdmin, requireAuth } from "@/lib/auth/server-auth";

export async function GET() {
  try {
    await requireAuth();
    const analytics = await getGoogleSheetAnalytics();
    return NextResponse.json({ success: true, data: analytics });
  } catch (error: any) {
    if (error?.statusCode === 401 || error?.statusCode === 403) {
      return NextResponse.json({ success: false, error: error.message }, { status: error.statusCode });
    }
    return NextResponse.json(
      { success: false, error: error.message || "Failed to load Google Sheet analytics" },
      { status: 500 }
    );
  }
}
