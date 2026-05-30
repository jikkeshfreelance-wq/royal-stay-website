import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect } from "react";
import { cn } from "../lib/utils";
import { links } from "../data/navigation";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  const isHomePage = location.pathname === "/";
  const isTransparentOnDark = isHomePage && !isScrolled;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out border-b border-transparent",
        isScrolled
          ? "bg-white/90 backdrop-blur-md py-4 shadow-sm border-gray-100"
          : "bg-transparent py-6",
      )}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex flex-col items-center group relative z-10">
          <span
            className={cn(
              "text-3xl font-serif tracking-wider font-medium transition-colors",
              isTransparentOnDark ? "text-white" : "text-brand-dark",
            )}
          >
            R
          </span>
          <span
            className={cn(
              "text-[10px] uppercase tracking-[0.2em] font-sans mt-1 transition-colors",
              isTransparentOnDark ? "text-white/80" : "text-gray-500",
            )}
          >
            Royal Stay
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {links.map((link) => {
            const isActive = location.pathname === link.path;

            if (link.name === "PROPERTIES") {
              const isPropertiesActive =
                location.pathname.startsWith("/properties");
              return (
                <div key={link.name} className="relative group/dropdown py-4">
                  <Link
                    to={link.path}
                    className={cn(
                      "text-xs font-sans uppercase tracking-[0.15em] transition-colors relative",
                      isPropertiesActive
                        ? isTransparentOnDark
                          ? "text-white font-medium"
                          : "text-brand-dark font-medium"
                        : isTransparentOnDark
                          ? "text-white/80 hover:text-white"
                          : "text-gray-500 hover:text-brand-dark",
                    )}
                  >
                    {link.name}
                    {isPropertiesActive && (
                      <motion.div
                        layoutId="navbar-indicator"
                        className={cn(
                          "absolute -bottom-2 left-0 right-0 h-[1px]",
                          isTransparentOnDark ? "bg-white" : "bg-brand-dark",
                        )}
                      />
                    )}
                  </Link>
                  <div className="absolute top-full left-1/2 -translate-x-1/2 mt-0 opacity-0 invisible group-hover/dropdown:opacity-100 group-hover/dropdown:visible transition-all duration-300 z-50">
                    <div className="bg-white border border-gray-100 shadow-xl w-64 flex flex-col py-2">
                      <Link
                        to="/properties/kanchipuram"
                        className="px-6 py-3 text-xs uppercase tracking-[0.1em] text-gray-500 hover:text-brand-dark hover:bg-gray-50 transition-colors"
                      >
                        Royal Stay Kanchipuram
                      </Link>
                      <Link
                        to="/properties/sharavanam"
                        className="px-6 py-3 text-xs uppercase tracking-[0.1em] text-gray-500 hover:text-brand-dark hover:bg-gray-50 transition-colors"
                      >
                        Kanchi Shantivan
                      </Link>
                    </div>
                  </div>
                </div>
              );
            }

            return (
              <Link
                key={link.name}
                to={link.path}
                className={cn(
                  "text-xs font-sans uppercase tracking-[0.15em] transition-colors relative group py-4",
                  isActive
                    ? isTransparentOnDark
                      ? "text-white font-medium"
                      : "text-brand-dark font-medium"
                    : isTransparentOnDark
                      ? "text-white/80 hover:text-white"
                      : "text-gray-500 hover:text-brand-dark",
                )}
              >
                {link.name}
                {isActive && (
                  <motion.div
                    layoutId="navbar-indicator"
                    className={cn(
                      "absolute -bottom-2 left-0 right-0 h-[1px]",
                      isTransparentOnDark ? "bg-white" : "bg-brand-dark",
                    )}
                  />
                )}
              </Link>
            );
          })}
        </div>

        {/* CTA */}
        <div className="hidden md:block">
          <Link
            to="/book"
            className={cn(
              "text-xs font-sans uppercase tracking-[0.1em] border px-6 py-3 transition-all duration-300",
              isTransparentOnDark
                ? "border-white text-white hover:bg-white hover:text-brand-dark"
                : "border-brand-dark text-brand-dark hover:bg-brand-dark hover:text-white",
            )}
          >
            BOOK NOW
          </Link>
        </div>

        {/* Mobile menu button could go here */}
      </div>
    </motion.nav>
  );
}
