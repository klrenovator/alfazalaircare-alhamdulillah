import { NextResponse } from "next/server";
import { getInsights } from "@/lib/search/analytics";

/**
 * Search insight endpoint.
 *
 * Disabled unless `SEARCH_INSIGHTS_TOKEN` is set, in which case it answers
 * `GET /api/search/insights` with `authorization: Bearer <token>`.
 *
 * The counters are per server instance — serverless instances are recycled —
 * so the durable record is the `search.query` line each search writes to the
 * server log. This endpoint is for a quick look, not for reporting.
 */
export async function GET(request: Request) {
  const token = process.env.SEARCH_INSIGHTS_TOKEN;
  if (!token) return new NextResponse("Not found", { status: 404 });

  const header = request.headers.get("authorization") ?? "";
  if (header !== `Bearer ${token}`) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  return NextResponse.json(getInsights(), {
    headers: { "cache-control": "no-store" },
  });
}
