import { motion } from "framer-motion";
import interiorImg from "@/assets/cafe-interior.jpg";

const stats = [
  { label: "Années d'expérience", value: "5+" },
  { label: "Variétés de Café", value: "24" },
  { label: "Clients Heureux", value: "10k" },
];

export const Experience = () => {
  return (
    <section className="py-24 overflow-hidden">
      <div className="container-narrow mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-20">
          
          {/* Texte + Stats */}
          <div className="lg:w-1/2 order-2 lg:order-1">
            <h2 className="text-5xl md:text-6xl font-serif font-bold mb-8 leading-tight text-[#F5EBDD]">
              Plus qu'un simple <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F5EBDD] to-[#C07748] decoration-4 decoration-[#C07748]/30 underline underline-offset-4">Café.</span>
            </h2>
            <p className="text-xl text-[#F5EBDD] mb-12 font-normal leading-relaxed">
              Un espace conçu pour inspirer. De l'arôme de nos grains torréfiés sur place à l'ambiance musicale soigneusement sélectionnée, chaque détail compte.
            </p>

            {/* Compteurs Animés */}
            <div className="grid grid-cols-3 gap-8 border-t border-[#F5EBDD]/10 pt-8">
              {stats.map((stat, i) => (
                <div key={i}>
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="text-3xl md:text-4xl font-semibold text-[#C07748] mb-1 font-serif"
                  >
                    {stat.value}
                  </motion.div>
                  <div className="text-xs font-semibold uppercase tracking-widest text-[#F5EBDD]">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Image Artistique */}
          <div className="lg:w-1/2 order-1 lg:order-2 relative">
            <motion.div 
              initial={{ rotate: -5, opacity: 0 }}
              whileInView={{ rotate: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative z-10 rounded-full overflow-hidden w-full aspect-square border-8 border-[#F5EBDD]/10 shadow-2xl"
            >
              <img src={interiorImg} alt="Interior" className="w-full h-full object-cover" />
            </motion.div>
            {/* Cercle décoratif */}
            <div className="absolute top-10 -right-10 w-full h-full rounded-full border-2 border-[#C07748]/20 -z-0 scale-90" />
          </div>

        </div>
      </div>
    </section>
  );
};

