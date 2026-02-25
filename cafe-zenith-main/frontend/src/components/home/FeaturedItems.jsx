import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

// Tes images
import img1 from "@/assets/coffee-latte.jpg";
import img2 from "@/assets/dessert-chocolate.jpg";
import img3 from "@/assets/dish-breakfast.jpg";

const items = [
  { 
    id: 1, 
    title: "Latte Signature", 
    description: "Émulsion parfaite de lait d'amande et caramel salé maison.",
    price: "8 €", 
    image: img1, 
    tag: "Favori",
    rating: 4.9
  },
  { 
    id: 2, 
    title: "Chocolat Noir", 
    description: "Cacao 70%, fleur de sel et zeste d'orange confite.",
    price: "12 €", 
    image: img2, 
    tag: "Douceur",
    rating: 4.8 
  },
  { 
    id: 3, 
    title: "Tartine Avocat", 
    description: "Pain au levain, avocat crémeux, Œufs pochés bio.",
    price: "18 €", 
    image: img3,  
    tag: "Sain",
    rating: 4.7 
  },
];

export const FeaturedItems = () => {
  return (
    <section className="py-24 md:py-32 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-[#C07748]/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#F5EBDD]/5 rounded-full blur-3xl translate-x-1/3 translate-y-1/3 pointer-events-none" />

      <div className="container-narrow mx-auto px-6 relative z-10">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-3 mb-4"
            >
              <div className="h-[1px] w-12 bg-[#F5EBDD]"></div>
              <span className="text-[#F5EBDD] font-medium tracking-[0.2em] uppercase text-sm">Le Menu</span>
            </motion.div>
            
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-6xl font-serif font-medium text-[#F5EBDD] leading-tight drop-shadow-[0_2px_2px_rgba(0,0,0,0.5)]"
            >
              Nos plats <span className="italic text-[#C07748]">favoris</span> du moment
            </motion.h2>
          </div>

          <motion.div
             initial={{ opacity: 0, x: 20 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             transition={{ delay: 0.2 }}
             className="hidden md:block"
          >
            <Link 
              to="/menu" 
              className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#C07748] text-white font-medium tracking-wide text-sm uppercase hover:bg-[#A8653B] transition-all duration-300 hover:shadow-lg hover:shadow-[#C07748]/20 hover:-translate-y-0.5"
            >
              <span>Voir tout le menu</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform stroke-[2px]" />
            </Link>
          </motion.div>
        </div>

        {/* Masonry-style Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
          {items.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.15, duration: 0.7, ease: "easeOut" }}
              className="group relative cursor-pointer"
            >
              {/* Card Container */}
              <div className="h-[520px] w-full rounded-[2rem] relative overflow-hidden shadow-xl transition-all duration-500 group-hover:-translate-y-2 bg-[#2B1E16] border border-white/10 group-hover:border-[#C07748]/30 group-hover:shadow-[#C07748]/10">
                
                {/* Floating Tag */}
                <div className="absolute top-6 left-6 z-30">
                  <div className="bg-white/95 backdrop-blur-md px-4 py-2 rounded-full shadow-lg flex items-center gap-2 transform transition-transform group-hover:scale-105 border border-[#F5EBDD]">
                     <span className="text-xs font-medium uppercase tracking-wider text-[#2B1E16]">{item.tag}</span>
                  </div>
                </div>

                {/* Rating Badge */}
                <div className="absolute top-6 right-6 z-30 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                   <div className="bg-[#2B1E16] text-[#F5EBDD] backdrop-blur-md px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-lg border border-[#F5EBDD]">
                      <Star className="w-3 h-3 fill-[#C07748] text-[#C07748]" />
                      <span className="text-xs font-medium">{item.rating}</span>
                   </div>
                </div>

                {/* Image */}
                <div className="w-full h-full overflow-hidden bg-[#F5EBDD]">
                  <motion.img 
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.8 }}
                    src={item.image} 
                    alt={item.title} 
                    className="w-full h-full object-cover"
                  />
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2B1E16] via-[#2B1E16]/40 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-500" />
                </div>

                {/* Content - Bottom Aligned */}
                <div className="absolute bottom-0 left-0 right-0 p-8 z-20 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-3xl font-serif font-semibold text-[#F5EBDD] mb-2 leading-none group-hover:text-[#C07748] transition-colors drop-shadow-lg tracking-tight">{item.title}</h3>
                    <span className="bg-[#C07748] text-[#2B1E16] text-xl font-semibold px-4 py-1 rounded-full shadow-lg shadow-[#C07748]/20">{item.price}</span>
                  </div>
                  
                  <div className="h-0 group-hover:h-auto overflow-hidden transition-all duration-500 ease-in-out opacity-0 group-hover:opacity-100 mb-4">
                     <p className="text-[#F5EBDD] text-sm font-normal leading-relaxed max-w-[95%] transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-100 drop-shadow-md">
                        {item.description}
                     </p>
                  </div>

                  <Link 
                    to="/menu"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#F5EBDD] text-[#2B1E16] font-medium text-sm uppercase tracking-wider hover:bg-white hover:scale-105 transition-all duration-300 shadow-lg"
                  >
                    Commander <ArrowUpRight className="w-5 h-5 stroke-[2px]" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mobile CTA */}
        <div className="mt-12 md:hidden flex justify-center">
            <Link to="/menu" className="btn-primary w-full max-w-sm">
                Découvrir le Menu Complet
            </Link>
        </div>

      </div>
    </section>
  );
};

