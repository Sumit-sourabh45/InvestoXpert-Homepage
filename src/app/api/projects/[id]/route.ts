import { proxy, validId } from "../../../../lib/api";
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  if (!validId(id))
    return Response.json(
      { error: { code: "INVALID_PARAM", message: "Invalid project ID" } },
      { status: 400 },
    );
  return proxy(request, `projects/${id}`);
}
