const Footer = () => {
  return (
    <footer className="bg-[#001d33] text-gray-300 ">
      <div className="w-11/12 max-w-7xl mx-auto py-10">

        {/* Footer Content */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">

          {/* Brand */}
          <div className="lg:col-span-1">
            <h2 className="text-lg font-bold text-white">
              Smart<span className="text-primary">Deals</span>
            </h2>

            <p className="text-xs leading-5 mt-3 max-w-xs text-gray-400">
              Your trusted marketplace for authentic local products.
              Discover the best deals from across Bangladesh.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">
              Quick Links
            </h3>

            <ul className="space-y-3 text-xs text-gray-400">
              <li>
                <a href="#" className="hover:text-primary transition">
                  All Products
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition">
                  Dashboard
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition">
                  Login
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition">
                  Register
                </a>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">
              Categories
            </h3>

            <ul className="space-y-3 text-xs text-gray-400">
              <li>Electronics</li>
              <li>Fashion</li>
              <li>Home & Living</li>
              <li>Groceries</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">
              Contact & Support
            </h3>

            <ul className="space-y-3 text-xs text-gray-400">
              <li>✉ support@smartdeals.com</li>
              <li>☎ +880 123 456 789</li>
              <li>⌖ 123 Commerce Street,<br />Dhaka, Bangladesh</li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">
              Social Links
            </h3>

            <div className="flex gap-4 text-white">
              <a href="#" className="hover:text-primary transition">
                ✉
              </a>
              <a href="#" className="hover:text-primary transition">
                f
              </a>
              <a href="#" className="hover:text-primary transition">
                ◎
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Border */}
        <div className="border-t border-white/10 mt-10 pt-5 text-center">
          <p className="text-xs text-gray-400">
            © 2025 SmartDeals. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;