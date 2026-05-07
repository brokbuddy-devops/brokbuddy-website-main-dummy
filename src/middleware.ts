import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  // Use Vercel's geo object, or header, or fallback to US
  const country = (request as any).geo?.country || request.headers.get("x-vercel-ip-country") || "US";

  // Clone headers to pass down to the route handler
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-country", country);

  return NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });
}

export const config = {
  // Match only the location API route to avoid processing other requests unnecessarily
  matcher: ["/api/location"],
};
