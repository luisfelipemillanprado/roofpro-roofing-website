/* liveness for the container health check: answered by the server itself, no cache, no outside calls */
export const dynamic = "force-dynamic";

export function GET() {
  return Response.json({ status: "ok" }, { headers: { "Cache-Control": "no-store" } });
}
