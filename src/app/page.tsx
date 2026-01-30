import Header from "@/components/Header";
import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import WhatYouGet from "@/components/WhatYouGet";
import Process from "@/components/Process";
import Pricing from "@/components/Pricing";
import FAQ from "@/components/FAQ";
import LeadCapture from "@/components/LeadCapture";
import Footer from "@/components/Footer";

export default function Home() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "How long does the AI audit take?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Our standard audit is delivered within 48 hours of our discovery call. Enterprise audits may take 3-5 business days depending on complexity."
        }
      },
      {
        "@type": "Question",
        "name": "What do I need to prepare before the audit?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Just your time for a 30-60 minute discovery call. We'll guide you through what we need to know about your business processes, pain points, and goals."
        }
      },
      {
        "@type": "Question",
        "name": "Do I need technical knowledge to understand the audit results?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Not at all. Our reports are written in plain English for business owners. We focus on ROI, time savings, and practical implementation steps - not technical jargon."
        }
      },
      {
        "@type": "Question",
        "name": "What if AI isn't right for my business?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "That's exactly what the audit will reveal. If we don't find meaningful AI opportunities, we'll tell you honestly. Our goal is to give you clarity, not sell you services you don't need."
        }
      },
      {
        "@type": "Question",
        "name": "Can you help implement the recommendations?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes! After the audit, you can choose to implement yourself using our detailed guides, or we can discuss implementation support. The audit gives you everything you need either way."
        }
      },
      {
        "@type": "Question",
        "name": "What industries do you work with?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We work with businesses across all industries - from professional services and e-commerce to manufacturing and healthcare. AI opportunities exist everywhere there are repetitive processes."
        }
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Header />
      <main>
        <Hero />
        <TrustBar />
        <WhatYouGet />
        <Process />
        <Pricing />
        <FAQ />
        <LeadCapture />
      </main>
      <Footer />
    </>
  );
}
