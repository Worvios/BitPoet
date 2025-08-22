"use client";
import Link from "next/link";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { usePathname } from "next/navigation";
import ThemeToggle from "./ThemeToggle";
import LocaleSwitcher from "./LocaleSwitcher";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const CommandPalette = dynamic(() => import("./CommandPalette"), {
  ssr: false,
});

export default function NavBar() {
  const t = useTranslations("nav");
  const pathname = usePathname() || "/en";
  const locale = pathname.split("/")[1] || "en";
  const base = `/${locale}`;

  // Menus
  const [moreOpen, setMoreOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const moreBtnRef = useRef<HTMLButtonElement | null>(null);
  const moreMenuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      const t = e.target as Node;
      if (
        moreOpen &&
        moreMenuRef.current &&
        !moreMenuRef.current.contains(t) &&
        moreBtnRef.current &&
        !moreBtnRef.current.contains(t)
      )
        setMoreOpen(false);
    }
    document.addEventListener("click", onDocClick);
    return () => document.removeEventListener("click", onDocClick);
  }, [moreOpen]);

  const links = [
    { href: `${base}`, label: t("home") },
    { href: `${base}/services`, label: t("services") },
    { href: `${base}/portfolio`, label: t("portfolio") },
    { href: `${base}/about`, label: t("about") },
    // Contact is the primary CTA
  ];

  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 2);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock background scroll when mobile menu is open
  useEffect(() => {
    if (typeof document === "undefined") return;
    const body = document.body;
    const prev = body.style.overflow;
    if (mobileOpen) {
      body.style.overflow = "hidden";
    } else {
      body.style.overflow = prev || "";
    }
    return () => {
      body.style.overflow = prev || "";
    };
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-50 bg-base-100/80 backdrop-blur supports-[backdrop-filter]:bg-base-100/65 border-b border-base-200/60 ${
        scrolled ? "shadow-sm" : "shadow-none"
      }`}
    >
      <nav className="container-responsive flex h-16 items-center justify-between">
        {/* Left: Brand */}
        <Link href={base} className="flex items-center gap-2">
          <Image
            src="/bitpoet-logo.png"
            alt="Bitpoet"
            width={28}
            height={28}
            className="rounded-sm"
          />
          <span className="font-semibold tracking-tight text-lg">Bitpoet</span>
        </Link>

        {/* Middle: Key links */}
        <ul className="hidden md:flex items-center gap-6">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`text-sm transition-colors hover:text-primary ${
                    active ? "text-primary" : "text-base-content/80"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Right: CTA + secondary in dropdown */}
        <div className="flex items-center gap-2">
          <Link
            href={`${base}/contact`}
            className="hidden sm:inline-flex btn btn-primary h-10 px-4 text-sm"
          >
            Start a project
          </Link>

          {/* More / secondary actions (desktop) */}
          <div className="hidden md:block relative">
            <button
              ref={moreBtnRef}
              onClick={() => setMoreOpen((v) => !v)}
              className="btn btn-ghost h-10 px-2"
              aria-haspopup="true"
              aria-expanded={moreOpen}
              aria-controls="nav-more-menu"
              aria-label="Open more options"
            >
              {/* More (kebab) icon */}
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <circle cx="5" cy="12" r="2" />
                <circle cx="12" cy="12" r="2" />
                <circle cx="19" cy="12" r="2" />
              </svg>
            </button>
            {moreOpen && (
              <div
                ref={moreMenuRef}
                id="nav-more-menu"
                className="absolute right-0 mt-2 w-56 rounded-box border border-base-200 bg-base-100 shadow-lg p-2 z-50"
              >
                <div className="px-3 py-2 text-xs text-base-content/60">
                  Region
                </div>
                <div className="px-3 pb-2 text-sm">Morocco • Europe</div>
                <div className="h-px bg-base-200 my-2" />
                <div className="px-2 py-2 flex items-center justify-between gap-2">
                  <span className="text-sm">Theme</span>
                  <ThemeToggle />
                </div>
                <div className="px-2 py-2">
                  <LocaleSwitcher />
                </div>
                <div className="h-px bg-base-200 my-2" />
                <button
                  className="btn btn-outline w-full"
                  onClick={() =>
                    document.dispatchEvent(
                      new KeyboardEvent("keydown", { key: "k", ctrlKey: true })
                    )
                  }
                  aria-label="Open command palette"
                >
                  Command palette ⌘K
                </button>
              </div>
            )}
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="md:hidden btn btn-ghost h-10 px-2"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label="Toggle navigation"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            >
              <path d="M4 7h16M4 12h16M4 17h12" />
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile menu: full-screen slide-in */}
      {mobileOpen && (
        <div
          id="mobile-menu"
          className="fixed inset-0 z-[60] md:hidden mobile-menu-panel"
          aria-modal="true"
          role="dialog"
        >
          <div className="absolute inset-0 animate-slideIn mobile-menu-panel">
            <div className="container-responsive py-6 space-y-6">
              <div className="flex items-center justify-between">
                <Link
                  href={base}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2"
                >
                  <Image
                    src="/bitpoet-logo.png"
                    alt="Bitpoet"
                    width={28}
                    height={28}
                    className="rounded-sm"
                  />
                  <span className="font-semibold tracking-tight text-lg">
                    Bitpoet
                  </span>
                </Link>
                <button
                  className="btn btn-ghost"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                >
                  ✕
                </button>
              </div>
              <nav className="grid gap-2">
                {[
                  ...links,
                  { href: `${base}/contact`, label: t("contact") },
                ].map((link) => {
                  const active = pathname === link.href;
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      aria-current={active ? "page" : undefined}
                      className={`text-2xl px-2 py-3 rounded-lg ${
                        active ? "bg-base-200" : "hover:bg-base-200"
                      }`}
                      onClick={() => setMobileOpen(false)}
                    >
                      {link.label}
                    </Link>
                  );
                })}
              </nav>
              <div className="h-px bg-base-200" />
              <div className="grid gap-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-base-content/70">Region</span>
                  <span className="chip">Morocco • Europe</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-base-content/70">Theme</span>
                  <ThemeToggle />
                </div>
                <LocaleSwitcher />
              </div>
              <button
                className="btn btn-outline w-full"
                onClick={() => {
                  setMobileOpen(false);
                  document.dispatchEvent(
                    new KeyboardEvent("keydown", { key: "k", ctrlKey: true })
                  );
                }}
                aria-label="Open command palette"
              >
                Command palette ⌘K
              </button>
              <Link
                href={`${base}/contact`}
                className="btn btn-primary w-full"
                onClick={() => setMobileOpen(false)}
              >
                Start a project
              </Link>
            </div>
          </div>
        </div>
      )}
      <CommandPalette />
    </header>
  );
}
