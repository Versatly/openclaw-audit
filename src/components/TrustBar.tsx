export default function TrustBar() {
  return (
    <section className="py-12 bg-white border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">
            Trusted by businesses making smart AI decisions
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center justify-items-center">
          <div className="flex flex-col items-center">
            <span className="text-3xl font-bold text-gray-900">48h</span>
            <span className="text-sm text-gray-500">Average Delivery</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-3xl font-bold text-gray-900">150+</span>
            <span className="text-sm text-gray-500">Audits Completed</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-3xl font-bold text-gray-900">$2.4M</span>
            <span className="text-sm text-gray-500">Client Savings Identified</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-3xl font-bold text-gray-900">97%</span>
            <span className="text-sm text-gray-500">Satisfaction Rate</span>
          </div>
        </div>
      </div>
    </section>
  );
}
