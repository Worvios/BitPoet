import { NextResponse } from "next/server";

const site = "https://bitpoet.dev";
const locales = ["en", "fr", "de", "es", "ar"] as const;
const paths = ["", "/services", "/portfolio", "/about", "/contact"]; // localized prefix appended

export function GET() {
  const urls = [] as string[];
  for (const locale of locales) {
    for (const p of paths) {
      const loc = `${site}/${locale}${p}`;
      urls.push(
        `<url><loc>${loc}</loc><changefreq>weekly</changefreq><priority>0.8</priority></url>`
      );
    }
  }

  const xml =
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    urls.join("\n") +
    `\n</urlset>`;

  return new NextResponse(xml, {
    headers: { "content-type": "application/xml; charset=utf-8" },
  });
}
