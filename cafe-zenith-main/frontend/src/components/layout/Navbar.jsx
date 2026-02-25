import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Coffee } from "lucide-react";

const navLinks = [
  { name: "Accueil", path: "/" },
  { name: "À Propos", path: "/about" },
  { name: "Menu", path: "/menu" },
  { name: "Réservations", path: "/reservations" },
  { name: "Contact", path: "/contact" },
];

export const Navbar = () => {
  // 1. D'abord on récupère la location
  const location = useLocation();

  // 2. Ensuite on initialise les états
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  // Maintenant 'location' existe, donc pas d'erreur ici :
  const [hoveredPath, setHoveredPath] = useState(location.pathname);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Met à jour hoveredPath quand on change de page
  useEffect(() => {
    setHoveredPath(location.pathname);
  }, [location.pathname]);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-white/5 ${scrolled
          ? "bg-[#2B1E16]/90 backdrop-blur-md py-4 shadow-xl"
          : "bg-transparent py-6"
        }`}
    >
      <nav className="container-narrow mx-auto px-6 flex items-center justify-between">

        {/* --- LOGO --- */}
        <Link to="/" className="flex items-center gap-3 group z-50">
          <div className="w-10 h-10 rounded-full bg-[#C07748] flex items-center justify-center text-[#2B1E16] transition-transform duration-300 group-hover:rotate-12 group-hover:shadow-[0_0_15px_rgba(192,119,72,0.5)]">
            <Coffee size={20} />
          </div>
          <span className="font-serif text-2xl font-bold text-[#F5EBDD] tracking-tight">
            Café Zenith
          </span>
        </Link>

        {/* --- DESKTOP LINKS --- */}
        <div className="hidden md:flex items-center bg-white/5 rounded-full px-2 py-1 backdrop-blur-sm border border-white/5">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onMouseEnter={() => setHoveredPath(link.path)}
              onMouseLeave={() => setHoveredPath(location.pathname)}
              className="relative px-5 py-2 rounded-full transition-colors"
            >
              {/* Fond coulissant animé */}
              {hoveredPath === link.path && (
                <motion.div
                  layoutId="navbar-pill"
                  className="absolute inset-0 bg-[#C07748] rounded-full"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}

              {/* Texte du lien */}
              <span className={`relative z-10 text-sm font-medium tracking-wide uppercase transition-colors ${
                  hoveredPath === link.path ? "text-[#2B1E16]" : "text-[#F5EBDD]"
                }`}>
                {link.name}
              </span>
            </Link>
          ))}
        </div>

        {/* --- CTA & MOBILE --- */}
        <div className="flex items-center gap-4">
          <Link to="/reservations" className="hidden md:block px-6 py-3 rounded-full bg-[#C07748] text-white font-medium tracking-wide text-sm uppercase shadow-lg shadow-[#C07748]/20 border border-white/5 hover:bg-[#A8653B] transition-all">
            Réserver
          </Link>

          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-white p-2">
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* --- MOBILE MENU --- */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "100vh" }}
            exit={{ opacity: 0, height: 0 }}
            className="fixed inset-0 bg-black/95 z-40 pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col gap-6">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.path}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Link
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className="text-3xl font-serif text-white hover:text-primary transition-colors"
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

