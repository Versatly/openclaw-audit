export default function Process() {
  const steps = [
    { num: "1", title: "Book a Call", desc: "Quick 30-minute discovery session to understand your business" },
    { num: "2", title: "We Analyze", desc: "Our AI experts dive deep into your operations and processes" },
    { num: "3", title: "Get Your Report", desc: "Receive actionable recommendations within 48 hours" }
  ];

  return (
    <section id="process" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Simple 3-Step Process</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, i) => (
            <div key={i} className="text-center">
              <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">{step.num}</div>
              <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
              <p className="text-gray-600">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
