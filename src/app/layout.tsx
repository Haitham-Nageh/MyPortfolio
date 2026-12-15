import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Instrument_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const display = Bricolage_Grotesque({ variable: "--font-display", subsets: ["latin"], display: "swap" });
const body = Instrument_Sans({ variable: "--font-body", subsets: ["latin"], display: "swap" });
const mono = JetBrains_Mono({ variable: "--font-mono", subsets: ["latin"], display: "swap" });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://haitham-alawneh.vercel.app";
const title = "Haitham Alawneh | Software Engineer & Odoo Developer";
const description =
  "Portfolio of Haitham Alawneh, a Computer Systems Engineering graduate from Palestine building backend systems, web applications, and Odoo ERP solutions. Software Engineer Intern at Acora UAE.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  authors: [{ name: "Haitham Alawneh" }],
  keywords: ["Haitham Alawneh", "Software Engineer", "Odoo Developer", "ERP", "TypeScript", "Node.js", "PostgreSQL"],
  openGraph: { title, description, type: "website", siteName: "Haitham Alawneh", url: "/", images: [{ url: "/og.png", width: 1200, height: 630, alt: title }] },
  twitter: { card: "summary_large_image", title, description, images: ["/og.png"] },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0A1A24" },
    { media: "(prefers-color-scheme: light)", color: "#F6F1E5" },
  ],
};

// Runs before paint: applies the saved theme (dark by default), marks JS as available
// so reveal animations only hide content when they can run, and skips the boot screen
// when it has already played this session.
const initScript = `try{var d=document.documentElement;d.classList.add("js");if(localStorage.getItem("theme")==="light")d.classList.remove("dark");if(sessionStorage.getItem("booted"))d.classList.add("boot-done")}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable} dark`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: initScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
