import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Smart Deals | Find More. Pay Less.",
  description: "اكتشف أفضل العروض والتخفيضات وأكواد الخصم في السعودية.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}<style>{`#mtg-signature{position:fixed!important;right:18px!important;bottom:18px!important;left:auto!important;top:auto!important;width:72px!important;height:72px!important;max-width:16vw!important;max-height:16vw!important;object-fit:contain!important;opacity:.38!important;z-index:9999!important;pointer-events:none!important;mix-blend-mode:screen!important;clip-path:inset(8% round 14%)!important;filter:drop-shadow(0 2px 8px rgba(199,166,106,.18))!important;animation:none!important;transition:none!important;transform:none!important}@media(max-width:640px){#mtg-signature{right:10px!important;bottom:12px!important;left:auto!important;top:auto!important;width:52px!important;height:52px!important;opacity:.34!important;animation:none!important;transition:none!important;transform:none!important}}@media print{#mtg-signature{display:none}}`}</style><style id="mtg-footer-style">.mtg-footer-logo{display:block;width:82px;height:auto;max-height:76px;object-fit:contain;opacity:.88;mix-blend-mode:screen;animation:none!important;transition:none!important;transform:none!important;margin-inline-start:auto}@media(max-width:640px){.mtg-footer-logo{width:64px;max-height:60px}}</style></body>
    </html>
  );
}
