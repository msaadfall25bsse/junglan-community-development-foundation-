import { NextRequest } from "next/server";
import { validateBody, validateQuery, createProjectSchema, projectQuerySchema } from "@/lib/validation";
import { getProjects, createProject } from "@/lib/services";
import { apiCreated, apiPaginated, handleApiError } from "@/lib/api";
import { getCurrentUser, requirePermission } from "@/lib/auth/server-auth";

export async function GET(req: NextRequest) {
  try {
    const query = validateQuery(req.nextUrl.searchParams, projectQuerySchema);
    const result = await getProjects(query);
    const user = await getCurrentUser();
    const visible = user?.role === "ADMIN" ? result.projects : result.projects.filter((p: any) => p.isPublic);
    return apiPaginated(visible, result.pagination);
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(req: NextRequest) {
  try {
    await requirePermission("PROJECTS_MANAGE");
    const body = await validateBody(req, createProjectSchema);
    const project = await createProject(body);
    return apiCreated(project, "Project created successfully.");
  } catch (error) {
    return handleApiError(error);
  }
}
