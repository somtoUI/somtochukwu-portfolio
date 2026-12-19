import type { Metadata, Viewport } from "next";
import "@fontsource-variable/space-grotesk";
import "@fontsource/ibm-plex-sans/400.css";
import "@fontsource/ibm-plex-sans/500.css";
import "./globals.css";
import { Header } from "@/components/Header";
import { Contact } from "@/components/Contact";
import { profile } from "@/content/profile";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${profile.name}, Product Designer and UI/UX Designer`, template: `%s | ${profile.shortName}` },
  description: profile.intro,
  openGraph: { type: "website", siteName: profile.name, locale: "en_GB" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#f3f1ec" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: "Product Designer",
    url: siteUrl,
    sameAs: [profile.contact.linkedin, ...profile.otherLinks.map((l) => l.url)].filter(Boolean),
  };

  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <a href="#main" className="sr-only z-50 bg-ink px-4 py-3 text-paper focus:not-sr-only focus:fixed focus:left-2 focus:top-2">
          Skip to content
        </a>
        <Header name={profile.shortName} />
        <main id="main">{children}</main>
        <Contact />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
