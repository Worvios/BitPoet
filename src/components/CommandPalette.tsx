"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement | null>(null);
  const router = useRouter();
  const pathname = usePathname() || "/en";
  const locale = pathname.split("/")[1] || "en";

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 0);
  }, [open]);

  type Item = { label: string; href: string; keywords?: string[] };
  const services: Item[] = useMemo(
    () => [
      {
        label: "Websites & Templates",
        href: `/${locale}/services#website`,
        keywords: ["site", "templates", "seo"],
      },
      {
        label: "POS Systems",
        href: `/${locale}/services#pos`,
        keywords: ["pos", "checkout", "retail"],
      },
      {
        label: "Stock Management",
        href: `/${locale}/services#stock`,
        keywords: ["inventory", "stock", "warehouse"],
      },
      {
        label: "Invoice Generator",
        href: `/${locale}/services#invoice`,
        keywords: ["invoice", "billing", "pdf"],
      },
    ],
    [locale]
  );

  const items = useMemo(() => {
    return [
      { label: "Home", href: `/${locale}` },
      { label: "Services", href: `/${locale}/services` },
      { label: "Portfolio", href: `/${locale}/portfolio` },
      { label: "About", href: `/${locale}/about` },
      { label: "Contact", href: `/${locale}/contact` },
      ...services,
    ];
  }, [locale, services]);

  const filtered = items.filter((i: Item) => {
    const q = query.toLowerCase();
    if (i.label.toLowerCase().includes(q)) return true;
    return Array.isArray(i.keywords) && i.keywords.some((k) => k.includes(q));
  });

  function go(href: string) {
    setOpen(false);
    router.push(href);
  }

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-24">
      <div
        className="absolute inset-0 bg-black/40"
        onClick={() => setOpen(false)}
      />
      <div className="relative w-full max-w-lg card glass">
        <input
          ref={inputRef}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search pages (Ctrl/Cmd+K)"
          className="w-full bg-transparent border-b border-base-300 px-3 py-2 outline-none"
        />
        <div className="max-h-64 overflow-auto">
          {filtered.map((i) => (
            <button
              key={i.href}
              onClick={() => go(i.href)}
              className="w-full text-left px-3 py-2 hover:bg-base-200"
            >
              {i.label}
            </button>
          ))}
          {filtered.length === 0 && (
            <div className="px-3 py-2 text-sm muted">No results</div>
          )}
        </div>
      </div>
    </div>
  );
}
