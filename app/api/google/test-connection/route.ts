import { NextResponse } from "next/server";
import { testGoogleConnection } from "@/lib/google/google-connection.service";
import { requireAdmin, requireAuth } from "@/lib/auth/server-auth";

export const dynamic = "force-dynamic";

/**
 * POST /api/google/test-connection
 * Executes a non-destructive health check of Google Drive and Sheets APIs.
 */
export async function POST() {
  try {
    await requireAdmin();
    const startTime = Date.now();
    const report = await testGoogleConnection();
    const durationMs = Date.now() - startTime;

    return NextResponse.json({
      success: report.connected,
      data: {
        ...report,
        latencyMs: durationMs,
      },
      message: report.message,
    });
  } catch (error: any) {
    if (error?.statusCode === 401 || error?.statusCode === 403) {
      return NextResponse.json({ success: false, error: error.message }, { status: error.statusCode });
    }
    return NextResponse.json(
      {
        success: false,
        error: error.message || "Failed to execute Google connection test",
      },
      { status: 500 }
    );
  }
}
