import { type NextRequest, NextResponse } from "next/server";
import { twins } from "@/lib/agentside";

export function proxy(request: NextRequest): Promise<Response> {
  return twins.handle(request, async () => NextResponse.next());
}

export const config = {
  matcher: [
    {
      missing: [{ key: "next-router-prefetch", type: "header" }],
      source: "/((?!_next/|api/|r/|favicon.ico).*)",
    },
  ],
};
