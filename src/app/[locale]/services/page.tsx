import type { Metadata } from "next";
import Script from "next/script";
// Service cards rendered via ServicesGrid
import FadeIn from "@/components/FadeIn";
import ServicesGrid from "@/components/ServicesGrid";
// Icons are handled inside ServicesGrid

export const metadata: Metadata = {
  title: "Services",
  description:
    "Websites, POS, stock management, and invoice tools crafted for clarity, speed, and scale.",
};

export default function ServicesPage() {
  const blocks = [
    {
      key: "website",
      icon: "🌐",
      title: "Websites & Templates",
      bullets: [
        "Launch-ready templates for startups and SMEs.",
        "Custom sites for businesses ready to scale globally.",
        "Built with modern frameworks for long-term reliability.",
      ],
      for: ["Startups", "SMEs", "Founders"],
      get: ["Responsive, multilingual", "SEO setup", "Analytics & forms"],
      intro:
        "Your digital presence should inspire trust in seconds. We design and build responsive, multilingual websites that are elegant, performant, and tailored for growth.",
      line: "A Bitpoet website isn’t just a page — it’s your brand’s first handshake with the world.",
    },
    {
      key: "pos",
      icon: "🧾",
      title: "POS Systems",
      bullets: [
        "Streamlined checkout.",
        "Real-time sales reports.",
        "Multi-location ready.",
      ],
      for: ["Retail", "Cafés", "Restaurants"],
      get: ["Fast POS UI", "Reports & exports", "Multi-store"],
      intro:
        "Retail, cafés, restaurants — we build POS solutions that simply work. Intuitive for staff, insightful for owners, and scalable as your business grows.",
      line: "Software that disappears into your workflow — powerful, yet invisible.",
    },
    {
      key: "stock",
      icon: "📦",
      title: "Stock Management",
      bullets: [
        "Real-time stock tracking.",
        "Smart alerts & reporting.",
        "Multi-language support.",
      ],
      for: ["Shops", "Warehouses", "E‑commerce"],
      get: ["Live tracking", "Alerts", "CSV import/export"],
      intro:
        "Inventory, simplified. A dashboard that feels clear, not crowded. Designed for small shops and growing businesses who need control without complexity.",
      line: "",
    },
    {
      key: "invoice",
      icon: "🧮",
      title: "Invoice Generator",
      bullets: [
        "Simple UI.",
        "Multiple currencies & languages.",
        "Ready-to-send PDFs.",
      ],
      for: ["Freelancers", "Agencies", "SMEs"],
      get: ["Pro invoices", "Multi-currency", "Email PDFs"],
      intro:
        "Professional invoices in seconds, not hours. Minimal design, multilingual options, and export-ready formats for freelancers and global businesses.",
      line: "Paperwork, but beautiful.",
    },
  ] as const;

  return (
    <div className="space-y-12">
      <header className="space-y-3 text-center">
        <FadeIn>
          <h1 className="text-4xl sm:text-5xl font-extrabold gradient-text">
            Services
          </h1>
        </FadeIn>
        <FadeIn>
          <p className="muted max-w-2xl mx-auto">
            Engineering-grade builds with designer polish — speed, clarity, and
            scale.
          </p>
        </FadeIn>
      </header>

      <ServicesGrid items={blocks} />
      <section className="card">
        <h2 className="text-xl font-semibold">Pricing</h2>
        <p className="muted text-sm">
          Anchors for planning — final quotes depend on scope and timeline.
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-4 text-sm">
          <div className="rounded-box border border-base-300 p-4">
            <div className="font-medium">Website</div>
            <div className="muted">from 20,000 MAD • from €2,000</div>
          </div>
          <div className="rounded-box border border-base-300 p-4">
            <div className="font-medium">POS</div>
            <div className="muted">from 30,000 MAD • from €3,000</div>
          </div>
          <div className="rounded-box border border-base-300 p-4">
            <div className="font-medium">Stock</div>
            <div className="muted">from 25,000 MAD • from €2,500</div>
          </div>
          <div className="rounded-box border border-base-300 p-4">
            <div className="font-medium">Invoice</div>
            <div className="muted">from 15,000 MAD • from €1,500</div>
          </div>
        </div>
        <div className="mt-4">
          <a className="btn btn-outline" href="#contact">
            Get a tailored quote →
          </a>
        </div>
      </section>
      <Script
        id="ld-services"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            blocks.map((b) => ({
              "@context": "https://schema.org",
              "@type": "Service",
              name: b.title,
              description: b.intro,
              provider: { "@type": "Organization", name: "Bitpoet" },
            }))
          ),
        }}
      />
    </div>
  );
}
