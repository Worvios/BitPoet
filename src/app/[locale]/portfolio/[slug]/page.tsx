import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import FadeIn from "@/components/FadeIn";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Case Study",
    description: "Project details and outcomes.",
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string; locale: string }>;
}) {
  const { slug, locale } = await params;
  const back = `/${locale}/portfolio`;
  const title = slug.replaceAll("-", " ");
  // Placeholder demo data; replace with real case data as needed.
  const stats = ["+38% Leads", "SEO-ready", "<100ms TTFB"]; // example
  const goals = ["More leads", "Faster load", "Multilingual"];
  const phases = ["Discovery", "Design", "Development", "Launch"];
  const tech = ["Next.js", "React", "Tailwind", "Vercel"];
  return (
    <div className="space-y-10">
      <Link href={back} className="link link-hover">
        ← Back to portfolio
      </Link>
      {/* Hero: impact snapshot */}
      <FadeIn>
        <section className="space-y-4">
          <h1 className="text-3xl sm:text-4xl font-semibold capitalize">
            {title}
          </h1>
          <p className="muted max-w-3xl">
            Scaling a consultancy’s online presence by 38% in 60 days.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            {stats.map((s) => (
              <span key={s} className="badge">
                {s}
              </span>
            ))}
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="aspect-video relative rounded-md overflow-hidden">
              <Image
                src="/modern-website.png"
                alt="Desktop view"
                fill
                className="object-cover"
              />
            </div>
            <div className="aspect-[9/16] relative rounded-md overflow-hidden">
              <Image
                src="/modern-website.png"
                alt="Mobile view"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </section>
      </FadeIn>

      {/* Client Context */}
      <section className="grid md:grid-cols-3 gap-6 items-start">
        <div className="md:col-span-2 space-y-2">
          <h2 className="text-xl font-semibold">Client Context</h2>
          <p className="muted">
            A growing consultancy needing a faster, multilingual website to
            convert more leads.
          </p>
          <div>
            <div className="font-medium">Challenges</div>
            <ul className="list-disc pl-5 text-sm muted">
              <li>Outdated site and low conversion</li>
              <li>Poor SEO and slow load times</li>
              <li>Lacked multilingual support</li>
            </ul>
          </div>
        </div>
        <div className="space-y-2">
          <h2 className="text-xl font-semibold">Goals</h2>
          <div className="grid grid-cols-3 gap-2">
            {goals.map((g) => (
              <div key={g} className="card text-sm text-center py-3">
                {g}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Approach */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Our Approach</h2>
        <div className="flex flex-wrap gap-2">
          {phases.map((p, i) => (
            <span key={p} className="chip">
              {i + 1}. {p}
            </span>
          ))}
        </div>
        <div>
          <div className="font-medium mb-2">Stack</div>
          <div className="chip-set">
            {tech.map((t) => (
              <span key={t} className="chip">
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Solution visuals */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">The Solution</h2>
        <div className="aspect-video relative rounded-md overflow-hidden">
          <Image
            src="/modern-website.png"
            alt="Full-width mockup"
            fill
            className="object-cover"
          />
        </div>
      </section>

      {/* Results */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Results</h2>
        <div className="grid sm:grid-cols-3 gap-3">
          {stats.map((s) => (
            <div key={s} className="card text-center py-6">
              <div className="text-2xl font-semibold">{s}</div>
              <span className="accent-divider mx-auto mt-2" />
            </div>
          ))}
        </div>
      </section>

      {/* Testimonial */}
      <section className="card">
        <blockquote className="space-y-2">
          <p>
            “Bitpoet moved fast and delivered results beyond expectations. Our
            leads climbed within weeks.”
          </p>
          <div className="muted text-sm">— Client name, Title</div>
        </blockquote>
      </section>

      {/* CTA */}
      <section className="sticky bottom-3">
        <div className="card glass flex items-center justify-between gap-3">
          <div className="text-sm">Want similar results?</div>
          <div className="flex items-center gap-2">
            <a className="btn btn-primary" href={`/${locale}/contact`}>
              Start your project
            </a>
            <a className="btn btn-outline" href={`/${locale}/services`}>
              Explore services
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
