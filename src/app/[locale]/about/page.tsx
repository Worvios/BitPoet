import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "Bitpoet is a boutique studio crafting clear, fast, and human‑centered software for growing businesses.",
};

export default function AboutPage() {
  return (
    <div className="space-y-12">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold">About Bitpoet</h1>
        <p className="muted max-w-2xl">
          A boutique studio where engineering meets design. We craft software
          that feels simple, moves fast, and scales with your ambitions.
        </p>
      </header>

      <section className="grid gap-6 md:grid-cols-[1fr,320px] items-start">
        <article className="card space-y-4">
          <h2 className="text-xl font-semibold">What is Bitpoet?</h2>
          <p>
            We build websites and internal tools that are sharp, fast, and
            human‑centered. Our philosophy is simple: software should feel like
            poetry — precise, intentional, and timeless.
          </p>
          <h3 className="font-medium">Vision</h3>
          <p>
            Technology should empower, not overwhelm. Minimal in form, powerful
            in function, and ready for global audiences.
          </p>

          <h3 className="font-medium">How we work</h3>
          <ol className="list-decimal pl-5 space-y-2 text-sm">
            <li>
              Discover → We clarify goals, constraints, and success metrics in a
              short, focused call.
            </li>
            <li>
              Design → We prototype quickly to validate flows, content, and
              visuals.
            </li>
            <li>
              Build → We ship in tight iterations with clear milestones and
              measurable outcomes.
            </li>
          </ol>

          <blockquote className="border-l-2 pl-3 text-sm italic border-neutral-300 dark:border-neutral-700">
            “Software isn’t just code. It’s an experience. At Bitpoet, we design
            that experience with intention.”
          </blockquote>
          <div>
            <h3 className="font-medium mb-2">Stack & skills</h3>
            <div className="chip-set">
              <span className="chip">Next.js</span>
              <span className="chip">TypeScript</span>
              <span className="chip">React</span>
              <span className="chip">Tailwind</span>
              <span className="chip">i18n</span>
              <span className="chip">Design systems</span>
              <span className="chip">Node</span>
              <span className="chip">REST/GraphQL</span>
            </div>
          </div>
        </article>

        <aside className="space-y-6">
          <div className="card flex items-center gap-4">
            <div className="w-16 h-16 rounded-md overflow-hidden bg-base-200 flex items-center justify-center">
              <Image
                src="/bitpoet-logo.png"
                alt="Founder placeholder"
                width={64}
                height={64}
                className="object-cover"
              />
            </div>
            <div className="text-sm">
              <div className="font-medium">Rabi</div>
              <div className="muted">Founder & Engineer</div>
            </div>
          </div>

          <div className="card text-sm">
            <div className="font-medium mb-1">Availability</div>
            <p className="muted">Based in Germany (CET). Global clients. </p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>Response within 1 business day</li>
              <li>Project start: typically within 1–2 weeks</li>
            </ul>
          </div>
        </aside>
      </section>
    </div>
  );
}
