import { NextResponse } from "next/server";
import { disconnectGoogleIntegration } from "@/lib/google/google-connection.service";
import { requireAdmin, requireAuth } from "@/lib/auth/server-auth";

export const dynamic = "force-dynamic";

/**
 * POST /api/google/disconnect
 * Safely disconnects the Google integration without deleting database records.
 */
export async function POST() {
  try {
    await requireAdmin();
    const result = await disconnectGoogleIntegration();
    return NextResponse.json(result);
  } catch (error: any) {
    if (error?.statusCode === 401 || error?.statusCode === 403) {
      return NextResponse.json({ success: false, error: error.message }, { status: error.statusCode });
    }
    return NextResponse.json(
      {
        success: false,
        error: error.message || "Failed to disconnect Google integration",
      },
      { status: 500 }
    );
  }
}
