import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { links } from "../data/navigation";

export function Footer() {
  return (
    <footer className="bg-[#FBFBF9] border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-8 text-center md:text-left">
          <div className="flex flex-col items-center md:items-start space-y-4">
            <div className="flex flex-col items-center group relative z-10 w-max">
              <span className="text-4xl font-serif tracking-wider font-medium text-brand-dark">
                R
              </span>
              <span className="text-xs uppercase tracking-[0.2em] font-sans text-gray-500 mt-2">
                Royal Stay
              </span>
            </div>
            <p className="text-sm text-gray-500 font-sans max-w-xs mt-6">
              Elevating spaces with timeless design and unmatched luxury.
            </p>
          </div>

          <div className="flex flex-col items-center space-y-8">
            <h4 className="text-xs uppercase tracking-[0.2em] font-sans text-brand-dark mb-4">
              Navigation
            </h4>
            <div className="flex flex-col space-y-4 items-center">
              {links.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className="text-sm font-serif tracking-widest text-gray-500 hover:text-brand-dark transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          <div className="flex flex-col items-center md:items-end space-y-8">
            <h4 className="text-xs uppercase tracking-[0.2em] font-sans text-brand-dark mb-4">
              Contact
            </h4>
            <a
              href="mailto:info@royalstay.com"
              className="text-lg font-serif tracking-wider text-gray-500 hover:text-brand-dark transition-colors"
            >
              INFO@ROYALSTAY.COM
            </a>
            <div className="flex space-x-6 mt-6">
              {/* Social icons placeholder */}
              {["Ig", "Fb", "X", "In"].map((platform) => (
                <a
                  key={platform}
                  href="#"
                  className="text-sm font-sans tracking-widest text-gray-400 hover:text-brand-dark transition-colors"
                >
                  {platform}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-24 pt-8 border-t border-gray-200 text-center flex flex-col sm:flex-row justify-between items-center text-xs text-gray-400 font-sans tracking-wider space-y-4 sm:space-y-0">
          <p>&copy; 2026 Royal Stay. All rights reserved.</p>
          <p>Powered by AI Studio</p>
        </div>
      </div>
    </footer>
  );
}
