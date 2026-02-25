import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowDown } from "lucide-react";
// Vérifie toujours ton chemin d'import image
import heroImage from "@/assets/cafe-interior.jpg";

export const Hero = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">

      {/* --- CONTENT --- */}
      <div className="relative z-30 container-narrow mx-auto px-6 text-center">

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mb-8"
        >
          <span className="inline-block px-4 py-2 rounded-full text-xs md:text-sm font-bold tracking-[0.2em] uppercase bg-white/10 text-orange-100 border border-white/20 backdrop-blur-md">
            Est. 2018 • Tunis
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="font-serif text-5xl md:text-7xl lg:text-9xl font-bold leading-tight text-[#F5EBDD] drop-shadow-2xl mb-8"
        >
          Café Zenith <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C07748] to-[#E8D090]">
            Par Excellence
          </span>
        </motion.h1>

        {/* --- BOUTONS --- */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-5 mt-16"
        >
          {/* Bouton 1 : Solide */}
          <Link
            to="/reservations"
            className="btn-gold min-w-[220px]"
          >
            Réserver une Table
          </Link>

          {/* Bouton 2 : Contour */}
          <Link
            to="/menu"
            className="btn-outline border-[#F5EBDD] text-[#F5EBDD] hover:bg-[#F5EBDD] hover:text-[#2B1E16] min-w-[220px]"
          >
            Découvrir le Menu
          </Link>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-[#F5EBDD]"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2"
        >
          <span className="text-[10px] tracking-widest uppercase">Défiler</span>
          <ArrowDown className="w-5 h-5" />
        </motion.div>
      </motion.div>
    </section>
  );
};

