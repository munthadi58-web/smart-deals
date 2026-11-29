import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Smart Deals | Find More. Pay Less.",
  description: "اكتشف أفضل العروض والتخفيضات وأكواد الخصم في السعودية.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}<img id="mtg-signature" src="https://muntasiron.com/assets/mtg-logo.jpg" alt="MUNTASIRON GROUP" aria-hidden="true" />
      <style>{`#mtg-signature{position:fixed;right:18px;bottom:18px;width:72px;height:72px;max-width:16vw;max-height:16vw;object-fit:contain;opacity:.38;z-index:9999;pointer-events:none;mix-blend-mode:screen;clip-path:inset(8% round 14%);filter:drop-shadow(0 2px 8px rgba(199,166,106,.18))}@media(max-width:640px){#mtg-signature{right:10px;bottom:12px;width:52px;height:52px;opacity:.34}}@media print{#mtg-signature{display:none}}`}</style></body>
    </html>
  );
}
