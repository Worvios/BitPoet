"use client";
import { motion } from "framer-motion";
import Image from "next/image";

export type PortfolioItem = {
  title: string;
  tag: string;
  desc: string;
  outcomes?: string[];
  story?: string;
  slug: string;
  image?: string;
};

export default function PortfolioGrid({
  items,
  locale,
}: {
  items: PortfolioItem[];
  locale: string;
}) {
  const container = {
    hidden: { opacity: 0, y: 6 },
    show: {
      opacity: 1,
      y: 0,
      transition: { staggerChildren: 0.06, delayChildren: 0.05 },
    },
  } as const;

  const itemAnim = {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0 },
  } as const;

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
    >
      {items.map((item) => (
        <motion.article
          key={item.title}
          variants={itemAnim}
          className="card group card-gradient overflow-hidden"
        >
          <div className="aspect-video relative rounded-md overflow-hidden">
            {item.image ? (
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover"
                priority={false}
              />
            ) : (
              <div className="media-skeleton w-full h-full" />
            )}
          </div>
          <div className="mt-4 space-y-2">
            <span className="badge">{item.tag}</span>
            <h3 className="text-lg font-semibold leading-tight">
              {item.title}
            </h3>
            <span className="accent-divider" />
            <p className="text-sm muted">{item.desc}</p>
            {item.story && <p className="text-sm">{item.story}</p>}
            {item.outcomes?.length ? (
              <ul className="list-disc pl-5 text-xs muted space-y-0.5">
                {item.outcomes.map((o) => (
                  <li key={o}>{o}</li>
                ))}
              </ul>
            ) : null}
          </div>
          <div className="mt-4 flex items-center gap-2 text-sm">
            <a
              className="btn btn-primary"
              href={`/${locale}/portfolio/${item.slug}`}
            >
              See details
            </a>
            <a className="btn btn-outline" href={`/${locale}/contact`}>
              Work with us
            </a>
          </div>
        </motion.article>
      ))}
    </motion.div>
  );
}
