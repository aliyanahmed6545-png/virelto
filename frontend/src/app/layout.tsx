import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { siteUrl } from "@/lib/site-url";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

// The public pages replace this with the texts from the settings, in app/(website)/layout.tsx.
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "VIRELTO Telecom Solutions", template: "%s | VIRELTO" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${jakarta.variable} antialiased`} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
