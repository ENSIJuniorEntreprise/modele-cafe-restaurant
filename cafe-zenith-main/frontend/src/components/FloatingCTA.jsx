import { motion } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import { CalendarDays } from "lucide-react";
export const FloatingCTA = () => {
    const location = useLocation();
    // Show only on home page and hide on other pages
    if (location.pathname !== "/") {
        return null;
    }

    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.92, y: 20 }} 
        animate={{ opacity: 1, scale: 1, y: 0 }} 
        transition={{ delay: 1.8, duration: 0.45 }} 
        className="floating-cta"
      >
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <Link aria-label="Réserver une table" to="/reservations" className="flex items-center gap-4 px-6 py-3 rounded-full bg-[#C07748] text-[#F5EBDD] font-medium shadow-[0_8px_30px_rgba(0,0,0,0.5)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.55)] transition-all duration-300 hover:scale-105">
            <span className="w-9 h-9 rounded-full bg-[#2B1E16]/10 flex items-center justify-center">
              <CalendarDays className="w-4 h-4 text-white" />
            </span>
            <span className="font-semibold">Réserver une Table</span>
          </Link>
        </motion.div>
      </motion.div>
    );
};
