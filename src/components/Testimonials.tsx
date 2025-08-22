import Image from "next/image";

export default function Testimonials() {
  const items = [
    {
      quote:
        "Bitpoet delivered fast, clean, and effective. We shipped in weeks, not months.",
      name: "Amira K.",
      title: "Founder, Studio North",
      avatar: "/window.svg",
    },
    {
      quote:
        "Clear process, great communication, and results that moved the needle.",
      name: "Jonas R.",
      title: "COO, Field & Oak",
      avatar: "/window.svg",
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
          <figure key={t.name} className="card card-gradient animate-slideIn">
            <div className="flex items-start gap-3">
              <Image
                src={t.avatar}
                alt=""
                width={36}
                height={36}
                className="rounded-full border border-base-300"
              />
              <div className="space-y-2">
                <p className="italic leading-relaxed">“{t.quote}”</p>
                <figcaption className="text-sm muted">
                  {t.name} — {t.title}
                </figcaption>
              </div>
            </div>
          </figure>
        ))}
      </div>
    </section>
  );
}
