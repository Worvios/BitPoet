"use client";
import { motion } from "framer-motion";
import ServiceCard from "@/components/ServiceCard";
import {
  IconSite,
  IconPos,
  IconStock,
  IconInvoice,
} from "@/components/tech-icons";

type Block = {
  key: "website" | "pos" | "stock" | "invoice" | (string & {});
  title: string;
  intro: string;
  bullets: ReadonlyArray<string>;
  for?: ReadonlyArray<string>;
  get?: ReadonlyArray<string>;
  line?: string;
};

export default function ServicesGrid({
  items,
}: {
  items: ReadonlyArray<Block>;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ staggerChildren: 0.06, delayChildren: 0.05 }}
      className="grid gap-6 grid-surface rounded-box p-4"
    >
      {items.map((b) => (
        <motion.div
          key={b.key}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <ServiceCard
            id={b.key}
            icon={
              b.key === "website" ? (
                <IconSite className="w-5 h-5" />
              ) : b.key === "pos" ? (
                <IconPos className="w-5 h-5" />
              ) : b.key === "stock" ? (
                <IconStock className="w-5 h-5" />
              ) : (
                <IconInvoice className="w-5 h-5" />
              )
            }
            title={b.title}
            intro={b.intro}
            bullets={b.bullets}
            who={b.for}
            get={b.get}
            line={b.line}
          />
        </motion.div>
      ))}
    </motion.div>
  );
}
