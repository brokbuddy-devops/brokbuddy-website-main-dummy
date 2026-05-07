import { NextResponse } from "next/server";
import { headers } from "next/headers";

export const dynamic = "force-dynamic";

export async function GET() {
  const headersList = await headers();
  const country = headersList.get("x-country") || "US";

  return NextResponse.json({ country });
}
