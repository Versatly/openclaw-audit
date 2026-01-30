import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL('https://openclawaudit.com'),
  title: {
    default: "OpenClaw Audit | AI Automation Audit for Your Business in 48 Hours",
    template: "%s | OpenClaw Audit"
  },
  description: "Find out exactly how AI can transform your business in 48 hours. Get a comprehensive AI automation audit with actionable recommendations and ROI projections.",
  keywords: ["AI audit", "AI automation", "business automation", "AI consulting", "digital transformation", "process automation", "AI ROI", "business efficiency"],
  authors: [{ name: "OpenClaw Audit" }],
  creator: "OpenClaw Audit",
  publisher: "OpenClaw Audit",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://openclawaudit.com',
    siteName: 'OpenClaw Audit',
    title: 'OpenClaw Audit | AI Automation Audit for Your Business in 48 Hours',
    description: 'Find out exactly how AI can transform your business in 48 hours. Get a comprehensive AI automation audit with actionable recommendations and ROI projections.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'OpenClaw Audit - AI Automation Audit Service',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'OpenClaw Audit | AI Automation Audit in 48 Hours',
    description: 'Find out exactly how AI can transform your business. Comprehensive audit with actionable recommendations.',
    images: ['/og-image.png'],
    creator: '@openclawaudit',
  },
  verification: {
    google: 'google-site-verification-code',
  },
  alternates: {
    canonical: 'https://openclawaudit.com',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "OpenClaw Audit",
              "url": "https://openclawaudit.com",
              "logo": "https://openclawaudit.com/logo.png",
              "description": "AI Automation Audit Service - Find out exactly how AI can transform your business in 48 hours.",
              "contactPoint": {
                "@type": "ContactPoint",
                "contactType": "sales",
                "email": "hello@openclawaudit.com"
              },
              "sameAs": []
            })
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Service",
              "name": "AI Automation Audit",
              "provider": {
                "@type": "Organization",
                "name": "OpenClaw Audit"
              },
              "description": "Comprehensive AI automation audit that identifies opportunities to transform your business with artificial intelligence. Delivered in 48 hours.",
              "areaServed": "Worldwide",
              "hasOfferCatalog": {
                "@type": "OfferCatalog",
                "name": "Audit Packages",
                "itemListElement": [
                  {
                    "@type": "Offer",
                    "name": "Starter Audit",
                    "price": "2000",
                    "priceCurrency": "USD"
                  },
                  {
                    "@type": "Offer",
                    "name": "Growth Audit",
                    "price": "5000",
                    "priceCurrency": "USD"
                  },
                  {
                    "@type": "Offer",
                    "name": "Enterprise Audit",
                    "price": "10000",
                    "priceCurrency": "USD"
                  }
                ]
              }
            })
          }}
        />
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  );
}
