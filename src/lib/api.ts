import type { City, Listings, Project } from "./catalogue";

const base = "https://investoxpert-mock-api.vercel.app/api/";
type Resource = "cities" | "projects" | "suggest" | `projects/${string}`;
async function upstream(resource: Resource, query: URLSearchParams) {
  const url = new URL(resource, base);
  url.search = query.toString();
  return fetch(url, {
    cache: "no-store",
    signal: AbortSignal.timeout(8000),
    redirect: "error",
  });
}

export async function proxy(request: Request, resource: Resource) {
  try {
    const response = await upstream(
      resource,
      new URL(request.url).searchParams,
    );
    return Response.json(await response.json(), {
      status: response.status,
      headers: { "Cache-Control": "no-store" },
    });
  } catch (error) {
    const timeout = error instanceof Error && error.name === "TimeoutError";
    return Response.json(
      {
        error: {
          code: timeout ? "TIMEOUT" : "UPSTREAM_ERROR",
          message: "Catalogue service unavailable.",
        },
      },
      { status: timeout ? 504 : 502 },
    );
  }
}

async function read<T>(
  resource: Resource,
  query = new URLSearchParams(),
): Promise<T> {
  const response = await upstream(resource, query);
  if (!response.ok)
    throw new Error("Catalogue request failed: " + response.status);
  const result = await response.json();
  if (!Array.isArray(result?.data)) throw new Error("Invalid catalogue data");
  return result;
}
export const getCities = () => read<{ data: City[] }>("cities");
export const getProjects = (query: URLSearchParams) =>
  read<Listings>("projects", query);
export function validId(id: string) {
  return /^[a-zA-Z0-9_-]{1,120}$/.test(id);
}
export async function getProject(id: string): Promise<Project | null> {
  if (!validId(id)) return null;
  const response = await upstream(`projects/${id}`, new URLSearchParams());
  if (response.status === 404) return null;
  if (!response.ok) throw new Error("Project unavailable");
  return (await response.json()).data;
}
