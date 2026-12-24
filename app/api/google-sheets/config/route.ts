import { NextRequest, NextResponse } from "next/server";
import {
  getStoredWebhookUrl,
  saveStoredWebhookUrl,
  testGoogleSheetsWebhook,
} from "@/lib/google-sheets";
import { requireAdmin, requireAuth } from "@/lib/auth/server-auth";

// Phase 1 security: the webhook URL is a credential — never return it to
// clients, and only an ADMIN may set it. Setting it triggers a server-side
// fetch, so the URL is allowlisted to Google Apps Script hosts (SSRF guard).
const ALLOWED_WEBHOOK_HOSTS = new Set([
  "script.google.com",
  "script.googleusercontent.com",
]);

function authErrorResponse(error: any) {
  if (error?.statusCode === 401 || error?.statusCode === 403) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: error.statusCode }
    );
  }
  return null;
}

export async function GET() {
  try {
    await requireAuth();
    const url = getStoredWebhookUrl();
    const isConfigured = Boolean(url && url.startsWith("https://"));
    return NextResponse.json({
      success: true,
      configured: isConfigured,
      webhookUrl: null,
    });
  } catch (error: any) {
    return (
      authErrorResponse(error) ||
      NextResponse.json(
        { success: false, error: "Failed to read Google Sheets configuration" },
        { status: 500 }
      )
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    await requireAdmin();
    const body = await request.json();
    const webhookUrl = (body.webhookUrl || "").trim();
    if (!webhookUrl) {
      return NextResponse.json(
        { success: false, error: "Webhook URL is required" },
        { status: 400 }
      );
    }
    let parsed: URL;
    try {
      parsed = new URL(webhookUrl);
    } catch {
      return NextResponse.json(
        { success: false, error: "Webhook URL is not a valid URL" },
        { status: 400 }
      );
    }
    if (parsed.protocol !== "https:" || !ALLOWED_WEBHOOK_HOSTS.has(parsed.hostname)) {
      return NextResponse.json(
        {
          success: false,
          error: "Webhook URL must be an https Google Apps Script URL (script.google.com).",
        },
        { status: 400 }
      );
    }
    const testResult = await testGoogleSheetsWebhook(webhookUrl);
    if (testResult.success) {
      saveStoredWebhookUrl(webhookUrl);
      return NextResponse.json({
        success: true,
        message: testResult.message || "Connected to Google Sheet successfully!",
        stats: testResult.stats,
      });
    }
    return NextResponse.json(
      { success: false, error: testResult.message },
      { status: 400 }
    );
  } catch (error: any) {
    return (
      authErrorResponse(error) ||
      NextResponse.json(
        { success: false, error: error.message || "Failed to configure Google Sheets Webhook" },
        { status: 500 }
      )
    );
  }
}
