export default function Pricing() {
  const plans = [
    { name: "Starter Audit", price: "$2,000", features: ["48-hour turnaround", "AI opportunity report", "ROI breakdown", "30-min strategy call"], popular: false },
    { name: "Growth Audit", price: "$5,000", features: ["Everything in Starter", "Implementation roadmap", "Tool recommendations", "90-day support", "Video walkthrough"], popular: true },
    { name: "Enterprise", price: "$10,000", features: ["Everything in Growth", "Multi-department analysis", "Custom integrations plan", "Quarterly reviews", "Dedicated advisor"], popular: false }
  ];

  return (
    <section id="pricing" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-4">Transparent Pricing</h2>
        <p className="text-center text-gray-600 mb-12">Choose the audit depth that fits your needs</p>
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, i) => (
            <div key={i} className={`bg-white rounded-xl p-8 ${plan.popular ? 'ring-2 ring-blue-600 shadow-xl' : 'border border-gray-200'}`}>
              {plan.popular && <span className="bg-blue-600 text-white text-sm px-3 py-1 rounded-full">Most Popular</span>}
              <h3 className="text-xl font-bold mt-4">{plan.name}</h3>
              <p className="text-4xl font-bold my-4">{plan.price}</p>
              <ul className="space-y-3 mb-8">
                {plan.features.map((f, j) => <li key={j} className="flex items-center gap-2"><span className="text-green-500">✓</span>{f}</li>)}
              </ul>
              <a href="#get-started" className={`block text-center py-3 rounded-lg font-semibold ${plan.popular ? 'bg-blue-600 text-white' : 'border border-gray-300 hover:bg-gray-50'}`}>Get Started</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
