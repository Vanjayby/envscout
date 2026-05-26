import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "EnvScout — Detect leaked secrets in env dumps",
  description: "Detect leaked secrets in env dumps. Powered by MiMo v2.5 Pro.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen overflow-x-hidden">{children}</body>
    </html>
  );
}
