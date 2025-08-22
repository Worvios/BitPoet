export default function Testimonials() {
  const items = [
    {
      quote:
        "Bitpoet delivered fast, clean, and effective. We shipped in weeks, not months.",
      name: "Amira K.",
      title: "Founder, Studio North",
    },
    {
      quote:
        "Clear process, great communication, and results that moved the needle.",
      name: "Jonas R.",
      title: "COO, Field & Oak",
    },
  ];
  return (
    <section className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold">What clients say</h2>
        <span className="accent-divider mt-2" />
      </div>
      <div className="grid sm:grid-cols-2 gap-6">
        {items.map((t) => (
          <blockquote key={t.name} className="card card-gradient">
            <p className="italic leading-relaxed">“{t.quote}”</p>
            <footer className="mt-3 text-sm muted">
              {t.name} — {t.title}
            </footer>
          </blockquote>
        ))}
      </div>
    </section>
  );
}
