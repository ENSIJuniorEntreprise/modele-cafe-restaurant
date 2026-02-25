import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "react-router-dom";
import { useRef } from "react";
// Réutilise l'image du hero ou une autre image sombre
import bgImage from "@/assets/hero-coffee.jpg"; 

export const ReservationCTA = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);

  return (
    <section ref={ref} className="relative h-[60vh] overflow-hidden flex items-center justify-center">
      <motion.div style={{ y }} className="absolute inset-0 z-0 bg-[#2B1E16]">
         <img src={bgImage} alt="Book now" className="w-full h-[120%] object-cover opacity-60 brightness-50" />
         <div className="absolute inset-0 bg-[#2B1E16]/40 mix-blend-multiply" />
      </motion.div>
      
      <div className="relative z-10 text-center px-6">
        <h2 className="text-5xl md:text-7xl font-serif text-[#F5EBDD] font-bold mb-8">
          Prêt pour l'expérience ?
        </h2>
        <Link to="/reservations" className="btn-gold text-lg px-10 py-5 h-auto">
          Réserver ma Table
        </Link>
      </div>
    </section>
  );
};
