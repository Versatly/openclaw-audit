'use client';
import { useState } from 'react';

export default function LeadCapture() {
  const [form, setForm] = useState({ name: '', email: '', company: '' });
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thanks! We\'ll be in touch within 24 hours.');
  };

  return (
    <section id="get-started" className="py-20 bg-gradient-to-r from-blue-600 to-indigo-600">
      <div className="max-w-xl mx-auto px-4 text-center text-white">
        <h2 className="text-3xl font-bold mb-4">Ready to Discover Your AI Potential?</h2>
        <p className="mb-8 text-blue-100">Get your personalized AI audit in 48 hours</p>
        <form onSubmit={handleSubmit} className="bg-white rounded-xl p-6 text-left">
          <div className="space-y-4">
            <input type="text" placeholder="Your Name" required className="w-full p-3 border rounded-lg" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
            <input type="email" placeholder="Work Email" required className="w-full p-3 border rounded-lg" value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
            <input type="text" placeholder="Company Name" className="w-full p-3 border rounded-lg" value={form.company} onChange={e => setForm({...form, company: e.target.value})} />
            <button type="submit" className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700">Book Your Free Discovery Call</button>
          </div>
        </form>
      </div>
    </section>
  );
}
