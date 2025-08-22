import { NextResponse } from "next/server";

// Simple robots.txt with sitemap reference
export function GET() {
  const body = [
    "User-agent: *",
    "Allow: /",
    "",
    "Sitemap: https://bitpoet.dev/sitemap.xml",
    "Host: bitpoet.dev",
  ].join("\n");

  return new NextResponse(body, {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}
