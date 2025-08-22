import type { Metadata } from "next";
import PortfolioGrid, { type PortfolioItem } from "@/components/PortfolioGrid";
import FadeIn from "@/components/FadeIn";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Selected work and outcomes delivered for clients.",
};
type Case = PortfolioItem;

export default async function PortfolioPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const items: Case[] = [
    {
      title: "Modern Business Website",
      tag: "Website",
      desc: "A fast, multilingual site for a growing consultancy.",
      outcomes: ["+38% leads in 60 days", "TTFB < 100ms", "SEO-ready"],
      story:
        "Launched in two weeks, optimized for search and speed to drive inbound leads.",
      slug: "modern-business-website",
      image: "/modern-website.png",
    },
    {
      title: "Caf\u00e9 POS System",
      tag: "POS",
      desc: "Simple to train, fast at the counter.",
      outcomes: [
        "Onboarding in 15 min",
        "Live sales dashboard",
        "Offline-safe",
      ],
      image: "/pos-system.png",
      story:
        "Cut training time from hours to 15 minutes and reduced operational errors.",
      slug: "cafe-pos",
    },
    {
      title: "Invoice Generator SaaS",
      tag: "SaaS",
      desc: "Professional invoices with global reach.",
      outcomes: ["Multi-currency", "PDF export", "Email delivery"],
      story: "Enabled freelancers to bill worldwide with one click.",
      slug: "invoice-saas",
      image: "/invoice-generator.png",
    },
    {
      title: "Inventory Dashboard",
      tag: "Business Tool",
      desc: "Clear, real-time stock control.",
      outcomes: ["Live counts", "Low-stock alerts", "CSV import/export"],
      story: "Surface bottlenecks early to keep fulfillment flowing.",
      slug: "inventory-dashboard",
      image: "/inventory-system.png",
    },
  ];

  const { locale } = await params;

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <FadeIn>
          <div className="space-y-2">
            <h1 className="text-3xl font-semibold gradient-text">
              We craft tools that empower businesses.
            </h1>
            <p className="muted max-w-3xl">
              From sleek websites to full SaaS systems, here’s a sample of what
              we deliver.
            </p>
          </div>
        </FadeIn>
      </div>
      <PortfolioGrid items={items} locale={locale} />
      <div className="mt-6 card glass">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 justify-between">
          <p className="text-sm">Have a project in mind? Let’s talk.</p>
          <div className="flex items-center gap-2">
            <a className="btn btn-primary" href={`/${locale}/contact`}>
              Email us
            </a>
            <a
              className="btn btn-outline"
              href="https://wa.me/0000000000"
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
