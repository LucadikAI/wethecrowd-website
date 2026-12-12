import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navLinks = [
    { name: "Over mij", path: "/over-luca" },
    { name: "Diensten", path: "/dit-doe-ik-graag" },
    { name: "Projecten", path: "/projecten" },
    { name: "Jubileum", path: "/jubileum" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 w-[calc(100%-3rem)] max-w-4xl`}>
      <div className={`flex justify-between items-center px-6 py-3 rounded-full transition-all duration-500 ${scrolled ? "bg-white/80 backdrop-blur-md border border-gray-100 shadow-lg" : "bg-white/40 backdrop-blur-sm border border-white/20 shadow-sm"}`}>
        <Link to="/" className="flex items-center">
          <img src="/wtc-logo.png" alt="WE THE CROWD" className="h-8 w-auto object-contain" />
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) =>
            link.path === "/contact" ? (
              <motion.div
                key={link.path}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.99 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                <Link
                  to={link.path}
                  className="px-5 py-2 bg-black text-white rounded-full text-sm font-bold hover:brightness-90 transition-colors inline-block"
                >
                  {link.name}
                </Link>
              </motion.div>
            ) : (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-semibold hover:text-brand-deep transition-colors ${location.pathname === link.path ? "text-brand-deep" : "text-gray-600"}`}
              >
                {link.name}
              </Link>
            )
          )}
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-black p-3 -m-3" aria-label={isOpen ? "Menu sluiten" : "Menu openen"} aria-expanded={isOpen} onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8, transition: { duration: 0.15, ease: "easeIn" } }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="absolute top-full left-0 w-full mt-4 bg-white/90 backdrop-blur-xl border border-gray-100 rounded-3xl shadow-2xl md:hidden py-8 px-6 flex flex-col gap-6"
          >
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="text-2xl font-bold hover:text-brand-deep transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
