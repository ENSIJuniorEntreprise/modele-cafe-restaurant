import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/home/Hero";
import { InfoCards } from "@/components/home/InfoCards";
import { Philosophy } from "@/components/home/Philosophy";
import { FeaturedItems } from "@/components/home/FeaturedItems";
import { Experience } from "@/components/home/Experience";
import { FloatingCTA } from "@/components/FloatingCTA";
import useBackground from "@/hooks/useBackground";
import cafeInterior from "@/assets/cafe-interior.jpg";
import { motion } from "framer-motion";

const Index = () => {
  useBackground(cafeInterior);
  return (
    <div className="min-h-screen relative bg-[#2B1E16]">
      {/* Global Home Background */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <motion.img
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          src={cafeInterior}
          alt="Artisan coffee"
          className="w-full h-full object-cover opacity-60 brightness-[0.8]"
        />
        <div className="absolute inset-0 bg-[#2B1E16]/30 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2B1E16] via-transparent to-[#2B1E16]/50" />
      </div>

      <div className="relative z-10">
        <Navbar />
        <main>
            <Hero />
            <InfoCards />
            <Philosophy />
            <FeaturedItems />
            <Experience />
        </main>
        <Footer />
        {/* <FloatingCTA /> */}
      </div>
    </div>
  );
};

export default Index;
