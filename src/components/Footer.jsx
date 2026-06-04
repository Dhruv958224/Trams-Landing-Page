export default function NewsletterFooter() {
  return (
    <footer>
      {/* Newsletter */}
      <div className="bg-green-100 px-4 sm:px-8 lg:px-16 py-12 sm:py-16 text-center relative">
        <h2 className="text-2xl sm:text-4xl font-bold mb-4">Subscribe to our newsletter</h2>
        <p className="text-gray-700 mb-6 max-w-xl mx-auto px-2">
          To make your stay special and even more memorable
        </p>
        <button className="bg-black text-white px-6 py-3 rounded hover:scale-105 transition-transform">
          Subscribe Now
        </button>

        {/* Decorative shapes */}
        <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 w-16 h-8 sm:w-24 sm:h-12 bg-pink-300 rounded-t-full"></div>
        <div className="absolute top-0 right-6 sm:right-10 w-20 h-2 sm:w-32 bg-red-400 rounded-full"></div>
      </div>

      {/* Footer Links */}
      <div className="bg-gray-900 text-gray-200 px-4 sm:px-8 lg:px-16 py-12">
        <div className="grid gap-8 sm:gap-12 md:grid-cols-4 mb-8">
          {/* Column 1 */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Company</h3>
            <ul className="space-y-2">
              <li className="hover:text-white cursor-pointer">Home</li>
              <li className="hover:text-white cursor-pointer">Studio</li>
              <li className="hover:text-white cursor-pointer">Service</li>
              <li className="hover:text-white cursor-pointer">Blog</li>
            </ul>
          </div>

          {/* Column 2 */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Terms & Policies</h3>
            <ul className="space-y-2">
              <li className="hover:text-white cursor-pointer">Privacy Policy</li>
              <li className="hover:text-white cursor-pointer">Terms & Conditions</li>
              <li className="hover:text-white cursor-pointer">Explore</li>
              <li className="hover:text-white cursor-pointer">Accessibility</li>
            </ul>
          </div>

          {/* Column 3 */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Follow Us</h3>
            <ul className="space-y-2">
              <li className="hover:text-white cursor-pointer">Instagram</li>
              <li className="hover:text-white cursor-pointer">LinkedIn</li>
              <li className="hover:text-white cursor-pointer">YouTube</li>
              <li className="hover:text-white cursor-pointer">Twitter</li>
            </ul>
          </div>

          {/* Column 4 */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <ul className="space-y-2">
              <li className="hover:text-white cursor-pointer">123 Business Street</li>
              <li className="hover:text-white cursor-pointer">+91 98765 43210</li>
              <li className="hover:text-white cursor-pointer">info@company.com</li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="flex flex-col md:flex-row justify-between items-center border-t border-gray-700 pt-6">
          <p className="text-sm">&copy; 2026 Company Name. All rights reserved.</p>
          <ul className="flex gap-4 sm:gap-6 mt-4 md:mt-0">
            <li className="hover:text-white cursor-pointer">Privacy</li>
            <li className="hover:text-white cursor-pointer">Terms</li>
            <li className="hover:text-white cursor-pointer">Contact</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
