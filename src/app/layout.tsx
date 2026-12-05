import type { Metadata } from "next";
import { Fraunces, Geist } from "next/font/google";
import { ClerkProvider } from "@clerk/nextjs";
import { Suspense } from "react";

import { CartAuthBridge, CartProvider } from "@/components/cart-provider";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getSiteUrl } from "@/lib/site";
import { getCategories } from "@/lib/store";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: getSiteUrl(),
  title: {
    default: "My Personal Organizer",
    template: "%s · My Personal Organizer",
  },
  description:
    "Browse performance parts by vehicle line, with fitment filters and a carefully organized catalog.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "My Personal Organizer",
    title: "My Personal Organizer",
    description:
      "Browse performance parts by vehicle line, with fitment filters and a carefully organized catalog.",
  },
  twitter: {
    card: "summary",
    title: "My Personal Organizer",
    description:
      "Browse performance parts by vehicle line, with fitment filters and a carefully organized catalog.",
  },
};

const themeInitializationScript = `
  try {
    var savedTheme = localStorage.getItem("my-personal-organizer-theme-v1");
    if (savedTheme === "light" || savedTheme === "dark") {
      document.documentElement.dataset.theme = savedTheme;
    }
  } catch (error) {
    console.warn("Could not read the saved theme preference.", error);
  }
`;

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "OnlineStore",
      "@id": `${getSiteUrl()}#store`,
      name: "My Personal Organizer",
      url: getSiteUrl().toString(),
      description:
        "Browse performance parts by vehicle line, with fitment filters and a carefully organized catalog.",
    },
    {
      "@type": "WebSite",
      "@id": `${getSiteUrl()}#website`,
      name: "My Personal Organizer",
      url: getSiteUrl().toString(),
      publisher: { "@id": `${getSiteUrl()}#store` },
    },
  ],
};

async function Nav() {
  const categories = await getCategories();
  return <SiteHeader categories={categories} />;
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geist.variable} ${fraunces.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitializationScript }} />
      </head>
      <body className="min-h-full flex flex-col bg-paper text-ink">
        <ClerkProvider
          appearance={{
            variables: {
              colorPrimary: "#9c2f1a",
              colorBackground: "#f3eee4",
              borderRadius: "0px",
            },
          }}
        >
          <CartProvider>
            <Suspense fallback={null}>
              <CartAuthBridge />
            </Suspense>
            <Suspense
              fallback={
                <header className="sticky top-0 z-40 border-b border-line bg-paper">
                  <div className="mx-auto flex h-16 max-w-7xl items-center px-6">
                    <span className="font-display text-2xl tracking-tight">My Personal Organizer</span>
                  </div>
                </header>
              }
            >
              <Nav />
            </Suspense>
            <Suspense fallback={<div className="min-h-[50vh] flex-1" />}>
              <main className="flex-1">{children}</main>
            </Suspense>
            <Suspense fallback={<footer className="mt-16 border-t border-line" />}>
              <SiteFooter />
            </Suspense>
          </CartProvider>
        </ClerkProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
