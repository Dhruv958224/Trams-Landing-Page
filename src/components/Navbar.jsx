export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full bg-white shadow z-50">
      <div className="flex justify-between items-center h-20 px-8">
        {/* Logo */}
        <div className="text-2xl font-bold">Elementum</div>

        {/* Navigation Links */}
        <ul className="hidden md:flex gap-8 text-gray-700 font-medium">
          <li className="cursor-pointer hover:text-black transition-colors">Home</li>
          <li className="cursor-pointer hover:text-black transition-colors">Studio</li>
          <li className="cursor-pointer hover:text-black transition-colors">Services</li>
          <li className="cursor-pointer hover:text-black transition-colors">Contact</li>
          <li className="cursor-pointer hover:text-black transition-colors">FAQs</li>
        </ul>

        {/* CTA Button */}
        <button className="bg-yellow-400 px-4 py-2 rounded hover:scale-105 transition-transform">
          →
        </button>
      </div>
    </nav>
  );
}
