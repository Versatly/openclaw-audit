export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
          <div className="font-bold text-xl">OpenClaw Audit</div>
          <p className="text-gray-400 text-sm">Discover how AI can transform your business</p>
        </div>
        <div className="text-gray-400 text-sm">© {new Date().getFullYear()} OpenClaw Audit. All rights reserved.</div>
      </div>
    </footer>
  );
}
