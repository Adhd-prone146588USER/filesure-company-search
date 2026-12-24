import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  // The title is set in CompanySearch, because it follows the search.
  description: "Find a company by its name, former name or company number, even if the spelling is off.",
};
export const viewport: Viewport = { width: "device-width", initialScale: 1,
  themeColor: [{ media: "(prefers-color-scheme: light)", color: "#ffffff" }, { media: "(prefers-color-scheme: dark)", color: "#0f1c25" }],
};

// Runs before the first paint, so the page never flashes the wrong theme.
const beforePaint = `(function(){var d=document.documentElement,t;try{t=localStorage.getItem("theme")}catch(e){}
d.dataset.theme=t==="dark"||t==="light"?t:matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";
if(location.search.length>1)d.dataset.opening=""})()`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" className={GeistSans.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: beforePaint }} />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
