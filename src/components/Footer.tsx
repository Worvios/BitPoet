import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-20 border-t border-base-200">
      <div className="container-responsive py-10 grid gap-8 md:grid-cols-3">
        {/* Left: Brand */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Image
              src="/bitpoet-logo.png"
              alt="Bitpoet"
              width={28}
              height={28}
              className="rounded-sm"
            />
            <span className="font-semibold">Bitpoet</span>
          </div>
          <p className="muted text-sm">Software & Soul.</p>
        </div>

        {/* Center: Navigation */}
        <nav className="flex flex-wrap items-center gap-4 md:justify-center text-sm">
          <Link href="/en" className="link link-hover">
            Home
          </Link>
          <Link href="/en/services" className="link link-hover">
            Services
          </Link>
          <Link href="/en/portfolio" className="link link-hover">
            Portfolio
          </Link>
          <Link href="/en/about" className="link link-hover">
            About
          </Link>
          <Link href="/en/contact" className="link link-hover">
            Contact
          </Link>
        </nav>

        {/* Right: Contact + Social */}
        <div className="space-y-2 md:text-right text-sm">
          <div>
            <a
              className="link link-hover"
              href="https://wa.me/0000000000"
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp →
            </a>
          </div>
          <div>
            <a className="link link-hover" href="mailto:info@bitpoet.com">
              info@bitpoet.com
            </a>
          </div>
          <div className="flex gap-4 md:justify-end">
            <a
              className="link link-hover"
              href="https://www.linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            <a
              className="link link-hover"
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            <a
              className="link link-hover"
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              Twitter
            </a>
            <a
              className="link link-hover"
              href="https://medium.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              Medium
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-base-200">
        <div className="container-responsive py-4 text-xs muted flex flex-col md:flex-row items-center justify-between gap-2">
          <div>© {year} Bitpoet. All rights reserved.</div>
          <div>
            © {year} Bitpoet. Built with precision & soul in Europe + Morocco.
          </div>
        </div>
      </div>
    </footer>
  );
}
