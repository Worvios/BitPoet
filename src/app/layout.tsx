import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bitpoet",
  description: "Modern software for growing businesses",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
