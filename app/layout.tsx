import type { Metadata } from "next";
import type { ReactNode } from "react";

import { getPortfolioData } from "@/lib/content";

import "./globals.css";

const { frontmatter } = getPortfolioData();

export const metadata: Metadata = {
  metadataBase: new URL(frontmatter.siteUrl),
  title: frontmatter.siteTitle,
  description: frontmatter.siteDescription,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "/",
    title: frontmatter.siteTitle,
    description: frontmatter.siteDescription,
    siteName: frontmatter.name,
  },
  twitter: {
    card: "summary",
    title: frontmatter.siteTitle,
    description: frontmatter.siteDescription,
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
      <body>{children}</body>
    </html>
  );
}
