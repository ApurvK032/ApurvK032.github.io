import type { Metadata } from "next";
import type { ReactNode } from "react";

import { getPortfolioData } from "@/lib/content";

import "./globals.css";

const { frontmatter } = getPortfolioData();

const socialImage = {
  url: frontmatter.ogImage,
  width: 1200,
  height: 630,
  alt: "Apurv Kushwaha wearing a Meta Quest headset while teleoperating a Trossen robot arm",
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: frontmatter.name,
  url: frontmatter.siteUrl,
  image: new URL(frontmatter.ogImage, frontmatter.siteUrl).toString(),
  description: frontmatter.headline,
  jobTitle: "Graduate Research Assistant, Robotics",
  affiliation: {
    "@type": "CollegeOrUniversity",
    name: "University of Minnesota Twin Cities",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Indian Institute of Technology Guwahati",
  },
  knowsAbout: [
    "Robot learning",
    "Robot manipulation",
    "Teleoperation",
    "Reinforcement learning",
    "Vision-language-action models",
    "Computer vision",
  ],
  sameAs: [
    frontmatter.github,
    frontmatter.linkedin,
    "https://scholar.google.com/citations?user=1XwQNOMAAAAJ",
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(frontmatter.siteUrl),
  title: frontmatter.siteTitle,
  description: frontmatter.siteDescription,
  authors: [{ name: frontmatter.name, url: frontmatter.siteUrl }],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "/",
    title: frontmatter.siteTitle,
    description: frontmatter.siteDescription,
    siteName: frontmatter.name,
    images: [socialImage],
  },
  twitter: {
    card: "summary_large_image",
    title: frontmatter.siteTitle,
    description: frontmatter.siteDescription,
    images: [socialImage],
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
