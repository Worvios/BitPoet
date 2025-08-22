import Link from "next/link";
import type { Metadata } from "next";
import { useLocale, useTranslations } from "next-intl";
import {
  IconGlobe,
  IconReceipt,
  IconBox,
  IconCalculator,
} from "@/components/icons";
import Testimonials from "@/components/Testimonials";

export const metadata: Metadata = {
  title: "Modern software for growing businesses",
  description:
    "Websites and tools that win customers — fast to launch, simple to use, built to scale.",
};

export default function HomePage() {
  const s = useTranslations("services");
  const locale = useLocale();
  return (
    <div className="space-y-16 hero-bg">
      <section className="text-center space-y-7">
        <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight">
          Launch faster. Sell smarter. Look world‑class.
        </h1>
        <p className="text-lg sm:text-xl muted max-w-2xl mx-auto">
          Websites and tools that convert. Designed for clarity, built to scale,
          delivered fast.
        </p>
        <div className="flex items-center justify-center">
          <a className="btn btn-gradient btn-lg" href={`/${locale}/contact`}>
            Start a project
          </a>
        </div>
        <div>
          <Link className="link link-hover" href={`/${locale}/portfolio`}>
            See our work →
          </Link>
        </div>
        <div className="muted text-sm flex items-center justify-center gap-4">
          <span>Trusted by founders and SMEs</span>
          <span>•</span>
          <span>Response within 1 business day</span>
        </div>
      </section>

      {/* Core Values */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { title: "Clarity", desc: "Minimal, intuitive interfaces." },
          { title: "Speed", desc: "Fast to launch, fast to scale." },
          { title: "Craft", desc: "Every detail intentional." },
          { title: "Reach", desc: "Built for global audiences." },
        ].map((v) => (
          <div key={v.title} className="card">
            <div className="font-semibold">{v.title} →</div>
            <div className="muted text-sm">{v.desc}</div>
          </div>
        ))}
      </section>

      <section id="services" className="space-y-8">
        <h2 className="text-2xl font-semibold">{s("title")}</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="card">
            <IconGlobe className="w-8 h-8 mb-2" />
            <h3 className="font-semibold mb-1">{s("website.title")}</h3>
            <p className="muted text-sm">{s("website.desc")}</p>
            <ul className="list-disc pl-5 text-sm mt-2">
              <li>Responsive, multi-language</li>
              <li>SEO-friendly, fast</li>
            </ul>
            <div className="mt-4">
              <Link className="btn btn-outline" href="#contact">
                {s("cta")}
              </Link>
            </div>
          </div>
          <div className="card">
            <IconReceipt className="w-8 h-8 mb-2" />
            <h3 className="font-semibold mb-1">{s("pos.title")}</h3>
            <p className="muted text-sm">{s("pos.desc")}</p>
            <ul className="list-disc pl-5 text-sm mt-2">
              <li>Simple checkout</li>
              <li>Real-time reports</li>
            </ul>
            <div className="mt-4">
              <Link className="btn btn-outline" href="#contact">
                {s("cta")}
              </Link>
            </div>
          </div>
          <div className="card">
            <IconBox className="w-8 h-8 mb-2" />
            <h3 className="font-semibold mb-1">{s("stock.title")}</h3>
            <p className="muted text-sm">{s("stock.desc")}</p>
            <ul className="list-disc pl-5 text-sm mt-2">
              <li>Track stock live</li>
              <li>Alerts and insights</li>
            </ul>
            <div className="mt-4">
              <Link className="btn btn-outline" href="#contact">
                {s("cta")}
              </Link>
            </div>
          </div>
          <div className="card">
            <IconCalculator className="w-8 h-8 mb-2" />
            <h3 className="font-semibold mb-1">{s("invoice.title")}</h3>
            <p className="muted text-sm">{s("invoice.desc")}</p>
            <ul className="list-disc pl-5 text-sm mt-2">
              <li>Multiple currencies</li>
              <li>Ready-to-send PDFs</li>
            </ul>
            <div className="mt-4">
              <Link className="btn btn-outline" href="#contact">
                {s("cta")}
              </Link>
            </div>
          </div>
        </div>
      </section>
      <Testimonials />
    </div>
  );
}
