import type { Metadata } from "next";
import { Space_Grotesk, Unbounded } from "next/font/google";
import "./globals.css";
import { config } from "@/data/config";

import Script from "next/script";
import SiteFrame from "@/components/site-frame";
import GitHubStars from "@/components/header/github-stars";
import { Providers } from "@/components/providers";
import { GoogleAnalytics } from "@next/third-parties/google";

/* Body/base font — Space Grotesk, bound to --font-sans (applied as `font-sans`
 * on <html>). Everything that isn't a heading inherits this. */
const spaceGroteskSans = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

/* Heading font — Unbounded, bound to --font-display and applied to h1–h6. */
const unbounded = Unbounded({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const site = config.site || undefined;

export const metadata: Metadata = {
  metadataBase: site ? new URL(site) : undefined,
  alternates: site ? { canonical: "./" } : undefined,
  title: config.title,
  description: config.description.long,
  keywords: config.keywords,
  authors: [{ name: config.author }],
  openGraph: {
    title: config.title,
    description: config.description.short,
    url: site,
    images: site ? [
      {
        url: config.ogImg,
        width: 1200,
        height: 630,
        alt: `${config.author}’s portfolio`,
      },
    ] : undefined,
    type: "website",
  },
  twitter: {
    card: site ? "summary_large_image" : "summary",
    title: config.title,
    description: config.description.short,
    images: site ? [config.ogImg] : undefined,
  },
  robots: {
    index: true,
    follow: true,
  },
};

// sameAs = profiles linked in hero/footer
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: config.author,
  url: site,
  jobTitle: config.tagline,
  description: config.description.short,
  homeLocation: { "@type": "Country", name: config.profile.location },
  alumniOf: config.profile.education.map(({ institution }) => ({
    "@type": "CollegeOrUniversity",
    name: institution,
  })),
  sameAs: [
    config.social.github,
    config.social.linkedin,
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const umamiSrc = process.env.UMAMI_DOMAIN;
  const umamiSiteId = process.env.UMAMI_SITE_ID;

  return (
    <html
      lang="en"
      className={[
        spaceGroteskSans.variable,
        unbounded.variable,
        "font-sans",
      ].join(" ")}
      suppressHydrationWarning
    >
      <head>
        <link rel="me" href={config.social.github} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {umamiSrc && umamiSiteId && (
          <Script
            defer
            src={umamiSrc}
            data-website-id={umamiSiteId}
          />
        )}
      </head>
      <body>
        <Providers>
          <SiteFrame githubStars={<GitHubStars className="mr-4" />}>
            {children}
          </SiteFrame>
        </Providers>
        {process.env.NEXT_PUBLIC_GA_ID && (
          <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />
        )}
      </body>
    </html>
  );
}
