import { proxy } from "../../../lib/api";
export function GET(request: Request) {
  return proxy(request, "projects");
}
