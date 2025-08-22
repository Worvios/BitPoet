"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function MobileCtaBar() {
  const pathname = usePathname();
  const onContact = pathname?.endsWith("/contact");
  if (onContact) return null;
  const locale = pathname?.split("/")[1] || "en";
  return (
    <div className="fixed bottom-0 left-0 right-0 sm:hidden bg-base-200 border-t border-base-300 p-3 flex items-center justify-between z-40">
      <span className="text-sm">Start a project</span>
      <Link href={`/${locale}/contact`} className="btn btn-primary">
        Book a call
      </Link>
    </div>
  );
}
