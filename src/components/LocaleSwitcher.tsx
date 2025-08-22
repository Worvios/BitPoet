"use client";
import { usePathname, useRouter } from "next/navigation";
import { useLocale } from "next-intl";
import { useEffect, useRef, useState } from "react";

const locales = [
  { code: "en", label: "English" },
  { code: "fr", label: "Français" },
  { code: "de", label: "Deutsch" },
  { code: "es", label: "Español" },
  { code: "ar", label: "العربية" },
];

export default function LocaleSwitcher() {
  const current = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const btnRef = useRef<HTMLButtonElement | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);

  function switchTo(next: string) {
    if (!pathname) return;
    const parts = pathname.split("/");
    parts[1] = next; // replace locale segment
    router.push(parts.join("/"));
    setOpen(false);
  }

  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      if (!open) return;
      const t = e.target as Node;
      if (
        menuRef.current &&
        !menuRef.current.contains(t) &&
        btnRef.current &&
        !btnRef.current.contains(t)
      ) {
        setOpen(false);
      }
    }
    document.addEventListener("click", onDocClick);
    return () => document.removeEventListener("click", onDocClick);
  }, [open]);

  // Keyboard interactions: open/close and roving focus
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (!open) return;
      const max = locales.length - 1;
      const currentIndex = itemRefs.current.findIndex(
        (el) => el === document.activeElement
      );
      if (e.key === "Escape") {
        e.preventDefault();
        setOpen(false);
        btnRef.current?.focus();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        const next = currentIndex < 0 ? 0 : Math.min(max, currentIndex + 1);
        itemRefs.current[next]?.focus();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        const prev = currentIndex < 0 ? max : Math.max(0, currentIndex - 1);
        itemRefs.current[prev]?.focus();
      } else if (e.key === "Home") {
        e.preventDefault();
        itemRefs.current[0]?.focus();
      } else if (e.key === "End") {
        e.preventDefault();
        itemRefs.current[max]?.focus();
      } else if (e.key === "Tab") {
        // keep focus within menu when open
        const first = itemRefs.current[0];
        const last = itemRefs.current[max];
        if (!first || !last) return;
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const label =
    locales.find((l) => l.code === current)?.label ?? current.toUpperCase();

  return (
    <div className="relative" aria-label="Language switcher">
      <button
        ref={btnRef}
        onClick={() => {
          setOpen((v) => !v);
          // set focus to current locale item on open
          setTimeout(() => {
            if (!open) {
              const idx = locales.findIndex((l) => l.code === current);
              if (idx >= 0) itemRefs.current[idx]?.focus();
            }
          }, 0);
        }}
        className="btn btn-outline h-9 px-3 text-sm"
        aria-haspopup="menu"
        aria-expanded={open ? "true" : "false"}
        aria-controls="locale-menu"
        aria-label="Select language"
      >
        {label}
        <span className="ml-2">▾</span>
      </button>
      {open && (
        <div
          ref={menuRef}
          className="absolute right-0 mt-2 w-40 menu bg-base-100 rounded-box shadow z-50 border border-base-300"
          role="menu"
          aria-label="Languages"
          id="locale-menu"
        >
          {locales.map((l, i) => (
            <button
              key={l.code}
              ref={(el) => {
                itemRefs.current[i] = el;
              }}
              onClick={() => switchTo(l.code)}
              className={`w-full text-left px-3 py-2 text-sm hover:bg-base-200 ${
                l.code === current ? "font-medium" : ""
              }`}
              role="menuitemradio"
              aria-checked={l.code === current}
            >
              {l.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
