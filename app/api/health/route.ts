import { checkDatabaseHealth } from "@/lib/db";
import { getActiveYearPeriod } from "@/lib/services";
import { apiSuccess, handleApiError } from "@/lib/api";
import { getCurrentUser } from "@/lib/auth/server-auth";

// ==============================================================================
// HEALTH CHECK ENDPOINT (GET /api/health)
// ==============================================================================
// Phase 1 security: public callers get only a coarse status. Database,
// driver, environment and uptime details are ADMIN-only.

export async function GET() {
  try {
    const healthStatus = checkDatabaseHealth();
    const isDbConfigured = healthStatus.isConfigured && healthStatus.status === "READY";
    const status = isDbConfigured ? "HEALTHY" : "DEGRADED";
    const httpStatus = isDbConfigured ? 200 : 503;

    const user = await getCurrentUser();
    if (user?.role !== "ADMIN") {
      return apiSuccess(
        { status, timestamp: new Date().toISOString() },
        "System operational health check",
        httpStatus
      );
    }

    let activeYear: string | null = null;
    if (isDbConfigured) {
      try {
        const period = await getActiveYearPeriod();
        activeYear = `${period.label} (${period.year})`;
      } catch {
        activeYear = "NO_ACTIVE_PERIOD_SET";
      }
    }

    const healthData = {
      status,
      database: isDbConfigured ? "CONNECTED" : "DISCONNECTED",
      driver: healthStatus.driver,
      activeYearPeriod: activeYear,
      environment: process.env.NODE_ENV || "development",
      timestamp: new Date().toISOString(),
      uptimeSeconds: Math.floor(process.uptime()),
    };

    return apiSuccess(healthData, "System operational health check", httpStatus);
  } catch (error) {
    return handleApiError(error);
  }
}
