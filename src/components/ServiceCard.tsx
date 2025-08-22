"use client";
import { ReactNode, useRef } from "react";

export type ServiceCardProps = {
  icon: ReactNode;
  title: string;
  intro: string;
  bullets: ReadonlyArray<string>;
  who?: ReadonlyArray<string>;
  get?: ReadonlyArray<string>;
  line?: string;
  id?: string;
};

export default function ServiceCard({
  icon,
  title,
  intro,
  bullets,
  who,
  get,
  line,
  id,
}: ServiceCardProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  function onMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    el.style.setProperty("--x", `${x}px`);
    el.style.setProperty("--y", `${y}px`);
  }

  return (
    <section
      id={id}
      ref={ref}
      onMouseMove={onMove}
      className="card glass relative overflow-hidden card-glow card-gradient"
    >
      <div className="relative flex items-start gap-4">
        <div className="w-10 h-10 rounded-md bg-base-300 grid place-items-center text-base-content/80">
          {icon}
        </div>
        <div className="space-y-3 flex-1">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-xl font-semibold">{title}</h2>
            {who?.length ? (
              <div className="chip-set hidden md:flex">
                {who.slice(0, 3).map((x) => (
                  <span className="chip" key={x}>
                    {x}
                  </span>
                ))}
              </div>
            ) : null}
          </div>
          <p className="muted">{intro}</p>
          <div className="grid sm:grid-cols-2 gap-3 text-sm">
            <div>
              <div className="font-medium">Core capabilities</div>
              <ul className="list-disc pl-5 space-y-1">
                {bullets.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
            <div>
              <div className="font-medium">What you get</div>
              <ul className="list-disc pl-5 space-y-1">
                {get?.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
          </div>
          <span className="accent-divider" />
          {line ? (
            <p className="text-sm italic border-l-2 pl-3 border-neutral-300 dark:border-neutral-700">
              {line}
            </p>
          ) : null}
          <div className="flex items-center gap-3">
            <a className="btn btn-primary" href="#contact">
              Start a project
            </a>
            <a className="btn btn-outline" href="#contact">
              Learn more →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
