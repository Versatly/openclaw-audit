'use client';
import { useState } from 'react';

export default function FAQ() {
  const faqs = [
    { q: "How long does the AI audit take?", a: "Our standard audit is delivered within 48 hours. Enterprise audits may take 3-5 business days." },
    { q: "What do I need to prepare?", a: "Just your time for a 30-60 minute discovery call. We'll guide you through everything." },
    { q: "Do I need technical knowledge?", a: "Not at all. Our reports are written in plain English, focused on ROI and practical steps." },
    { q: "What if AI isn't right for my business?", a: "We'll tell you honestly. Our goal is clarity, not selling services you don't need." },
    { q: "Can you help implement recommendations?", a: "Yes! We offer implementation services through our partners at Forward OpenClaw." }
  ];
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="py-20 bg-white">
      <div className="max-w-3xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="border border-gray-200 rounded-lg">
              <button onClick={() => setOpen(open === i ? null : i)} className="w-full text-left p-4 font-semibold flex justify-between items-center">
                {faq.q}
                <span>{open === i ? '−' : '+'}</span>
              </button>
              {open === i && <div className="p-4 pt-0 text-gray-600">{faq.a}</div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
