import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { 
  Heart, Leaf, Users, Award, Coffee, Sparkles, 
  Clock, Music, Wind, Star, ArrowRight, User
} from "lucide-react";
import { Link } from "react-router-dom";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingCTA } from "@/components/FloatingCTA";
import cafeInterior from "@/assets/cafe-interior.jpg";
import heroCoffee from "@/assets/hero-coffee.jpg";
import coffeeLatte from "@/assets/coffee-latte.jpg";
import tl from "@/assets/tl.webp";
import istock from "@/assets/istockphoto-2192499195-612x612.jpg";
import ev2 from "@/assets/EV-2.jpg";
import chef from "@/assets/chef-cooking.png";
import hotCup from "@/assets/hot-cup-cappuccino-with-cinnamon.jpg";
import cafeBlur from "@/assets/cafe-au-cafe-blur-restaurant-au-bokeh_1421-472.avif";
import { cn } from "@/lib/utils";

const Section = ({ children, className, id }) => (
  <motion.section 
    id={id}
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.8 }}
    className={cn("container-narrow mx-auto px-6 py-24", className)}
  >
    {children}
  </motion.section>
);

const About = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  return (
    <div className="min-h-screen relative bg-[#2B1E16] overflow-hidden">
      
      {/* --- BACKGROUND GLOBAL --- */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <motion.div 
            style={{ backgroundImage: `url(${cafeInterior})` }}
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 2 }}
            className="w-full h-full bg-cover bg-center opacity-40 brightness-50"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#2B1E16] via-[#2B1E16]/80 to-[#2B1E16] mix-blend-overlay" />
        <div className="absolute inset-0 bg-[#2B1E16]/30 backdrop-blur-[2px]" />
      </div>

      <Navbar />

      <main className="relative z-10 pt-32">
        
        {/* 1. HERO SECTION */}
        <section className="min-h-[85vh] flex flex-col items-center justify-start pt-20 text-center px-6 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="max-w-5xl"
          >
             <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="inline-flex items-center gap-2 mb-8 px-4 py-2 border border-[#F5EBDD]/20 rounded-full bg-[#F5EBDD]/5"
             >
                <Sparkles className="w-4 h-4 text-[#C07748]" />
                <span className="text-[#F5EBDD] text-xs font-medium tracking-[0.2em] uppercase">L'Excellence depuis 2018</span>
             </motion.div>

            <h1 className="font-serif text-6xl md:text-8xl font-bold text-[#F5EBDD] leading-tight mb-8 tracking-tight drop-shadow-xl">
              L'Art du Café <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C07748] via-[#e6a37c] to-[#F5EBDD] italic">
                Réinventé
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-[#F5EBDD]/80 font-light max-w-2xl mx-auto leading-relaxed mb-12">
              Une ode à la lenteur, au goût et aux rencontres authentiques. 
              Bienvenue dans notre univers où chaque tasse raconte une histoire.
            </p>

            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <a href="#histoire" className="inline-flex items-center gap-3 bg-[#C07748] text-white px-8 py-3 rounded-full text-sm font-medium tracking-widest uppercase shadow-lg shadow-[#C07748]/20 border border-white/5 hover:bg-[#A8653B] transition-all">
                Découvrir notre univers
                <ArrowRight className="w-4 h-4" />
              </a>
            </motion.div>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2 text-[#F5EBDD]/50"
          >
            <div className="w-[1px] h-20 bg-gradient-to-b from-transparent via-[#C07748] to-transparent"></div>
          </motion.div>
        </section>


        {/* 2. NOTRE HISTOIRE (Storytelling) */}
        <Section id="histoire" className="relative">
          <div className="grid md:grid-cols-2 gap-16 items-center">
             <div className="space-y-8">
                <span className="text-[#C07748] font-medium tracking-widest uppercase text-sm border-b border-[#C07748] pb-2">Notre Origine</span>
                <h2 className="font-serif text-4xl md:text-5xl text-[#F5EBDD] leading-tight">
                  Né d'une <span className="italic text-[#C07748]">passion</span> dévorante pour l'authentique.
                </h2>
                <div className="space-y-6 text-[#F5EBDD]/80 text-lg font-light leading-relaxed">
                   <p>
                     Tout a commencé par un voyage. Pas seulement géographique, mais sensoriel. 
                     En parcourant les plantations de café d'Éthiopie et de Colombie, nous avons compris que le café n'était pas juste une boisson.
                   </p>
                   <p>
                     C'est un rituel. Un lien. Une science.
                   </p>
                   <p>
                     Café Zenith est né de cette volonté de ramener l'excellence brute au cœur de la ville. 
                     Loin des chaînes standardisées, nous avons voulu créer un sanctuaire pour les puristes et les rêveurs.
                   </p>
                </div>
             </div>
             
             <div className="relative h-[600px] rounded-full overflow-hidden border border-[#F5EBDD]/10">
                <div className="absolute inset-0 bg-[#2B1E16]/20 mix-blend-multiply z-10"></div>
                <motion.img 
                  style={{ y }}
                  src={heroCoffee} 
                  alt="Preparation café" 
                  className="w-full h-full object-cover"
                />
             </div>
          </div>
        </Section>


        {/* 3. PHILOSOPHIE - Flip Cards */}
        <Section className="my-12 relative z-20">
            <style>{`
              .flip-perspective { perspective: 1000px; }
              .flip-card-inner {
                position: relative;
                width: 100%;
                height: 100%;
                text-align: center;
                transition: transform 0.8s;
                transform-style: preserve-3d;
              }
              .flip-group:hover .flip-card-inner {
                transform: rotateY(180deg);
              }
              .flip-card-front, .flip-card-back {
                position: absolute;
                inset: 0;
                width: 100%;
                height: 100%;
                -webkit-backface-visibility: hidden;
                backface-visibility: hidden;
                border-radius: 0.25rem;
              }
              .flip-card-back {
                transform: rotateY(180deg);
              }
            `}</style>

            <div className="text-center max-w-3xl mx-auto mb-16">
               <h2 className="font-serif text-6xl md:text-7xl text-[#C07748] mb-8 font-medium">Notre Philosophie</h2>
               <p className="text-[#F5EBDD] text-xl md:text-2xl font-light italic tracking-wide leading-relaxed">
                  "Passez votre souris pour révéler l'âme de notre café."
               </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 h-[500px]">
               {[
                 { 
                    id: 1,
                    image: chef, 
                    titleHighlight: "Sourcing", 
                    titleMain: "Éthique", 
                    desc: "Nous connaissons chaque fermier. Traçabilité totale, respect de la terre et des hommes.",
                    link: "/menu"
                 },
                 { 
                    id: 2,
                    image: hotCup, 
                    titleHighlight: "Art de la", 
                    titleMain: "Torréfaction", 
                    desc: "Torréfaction sur place, par petites quantités, pour révéler la complexité aromatique.",
                    link: "#experience"
                 },
                 { 
                    id: 3,
                    image: cafeBlur, 
                    titleHighlight: "Pure", 
                    titleMain: "Hospitalité", 
                    desc: "Vous n'êtes pas un numéro. Vous êtes notre invité. Le service est notre noblesse.",
                    link: "/reservations"
                 }
               ].map((item, i) => (
                 <div key={i} className="flip-group flip-perspective h-full cursor-pointer group">
                    <div className="flip-card-inner shadow-2xl rounded-2xl">
                        {/* Front Face */}
                        <div className="flip-card-front overflow-hidden rounded-2xl">
                           {/* Background Image */}
                           <img src={item.image} alt={item.titleMain} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                           {/* Dark Gradient Overlay */}
                           <div className="absolute inset-0 bg-gradient-to-t from-[#1A120D]/90 via-[#1A120D]/40 to-transparent opacity-90"></div>
                           
                           {/* Content Top-Left */}
                           <div className="absolute top-0 left-0 p-8 w-full">
                               {/* Small Line */}
                               <div className="w-12 h-1 bg-[#F5EBDD] mb-4"></div>
                               {/* Typography Stack */}
                               <h3 className="font-serif text-3xl leading-none">
                                 <span className="block text-[#C07748] font-bold mb-1">{item.titleHighlight}</span>
                                 <span className="block text-[#F5EBDD]">{item.titleMain}</span>
                               </h3>
                           </div>
                        </div>

                        {/* Back Face */}
                        <div className="flip-card-back bg-[#1A120D] flex flex-col items-center justify-center p-8 text-center px-6 rounded-2xl border border-[#C07748]/30 relative overflow-hidden">
                           
                           {/* No Title on Back Face as requested */}
                           
                           <p className="text-[#F5EBDD]/80 leading-relaxed font-light mt-12 mb-8 text-lg">
                              {item.desc}
                           </p>
                           
                           <Link to={item.link} className="px-6 py-2 border border-[#C07748] text-[#C07748] text-sm tracking-widest uppercase hover:bg-[#C07748] hover:text-[#F5EBDD] transition-colors duration-300">
                              En savoir plus
                           </Link>
                        </div>
                    </div>
                 </div>
               ))}
            </div>
        </Section>


        {/* 4. EXPERIENCE CLIENT (Visual Split) */}
        <Section className="py-24">
           <div className="grid md:grid-cols-2 gap-16 items-center">
              <div className="order-2 md:order-1 relative">
                  <div className="grid grid-cols-2 gap-4">
                     <motion.div 
                        whileHover={{ y: -10 }}
                        className="space-y-4 mt-12"
                     >
                        <div className="rounded-2xl overflow-hidden h-64 shadow-lg border border-[#F5EBDD]/10">
                           <img src={coffeeLatte} className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" alt="Latte Art" />
                        </div>
                     </motion.div>
                     <motion.div 
                        whileHover={{ y: 10 }}
                        className="space-y-4"
                     >
                        <div className="rounded-2xl overflow-hidden h-64 shadow-lg border border-[#F5EBDD]/10">
                           <img src={heroCoffee} className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" alt="Ambiance" />
                        </div>
                     </motion.div>
                  </div>
                  {/* Floating Circle */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-[#2B1E16] rounded-full flex items-center justify-center border border-[#C07748] shadow-2xl z-10">
                      <Music className="w-10 h-10 text-[#C07748]" />
                  </div>
              </div>

              <div className="order-1 md:order-2 text-left">
                  <h2 className="font-serif text-5xl md:text-6xl text-[#F5EBDD] mb-8 leading-tight">
                    Fermez les yeux. <br/>
                    <span className="italic text-[#C07748]">Sentez.</span>
                  </h2>

                  <div className="space-y-6 text-[#F5EBDD]/70 font-light text-lg">
                     <p className="pl-6 border-l-2 border-[#C07748]">
                       L'odeur du grain fraîchement moulu vous accueille dès le seuil. 
                       La lumière chaude et tamisée caresse le bois brut des tables. 
                       En fond, une mélodie jazz feutrée se mêle au murmure de la vapeur.
                     </p>
                     <p>
                       Ici, le temps s'arrête. Le tact du cuir des banquettes, la chaleur de la céramique entre vos mains, 
                       la première gorgée complexe et ronde... Tout est pensé pour éveiller vos sens en douceur.
                     </p>
                  </div>
              </div>
           </div>
        </Section>


        {/* 5. AVIS */}
        <Section className="pb-32">
           <div className="text-center mb-24">
              <h2 className="font-serif text-6xl md:text-8xl text-transparent bg-clip-text bg-gradient-to-r from-[#F5EBDD] to-[#C07748] mt-4 font-bold drop-shadow-md">L'Avis de nos Clients</h2>
           </div>

           <div className="grid md:grid-cols-3 gap-24 px-4">
              {[
                { name: "Sophie M.", role: "Habituée", bio: "Absolument divin. L'atmosphère est incomparable, et le personnel d'une gentillesse rare.", image: istock },
                { name: "Thomas L.", role: "Amateur de Café", bio: "La torréfaction est maîtrisée à la perfection. Chaque tasse est une découverte.", image: ev2 },
                { name: "Claire D.", role: "Freelance", bio: "Mon refuge pour travailler. Le calme, le jazz en fond et un latte parfait.", image: tl }
              ].map((member, i) => (
                <motion.div 
                  key={i}
                  whileHover={{ y: -10 }}
                  className="group text-center bg-[#2B1E16] border border-[#F5EBDD]/5 p-8 rounded-2xl shadow-xl hover:border-[#C07748]/30 transition-all duration-500"
                >
                   <div className="relative w-32 h-32 mx-auto mb-6 rounded-full p-1 border border-[#F5EBDD]/10 group-hover:border-[#C07748] transition-colors">
                      <img src={member.image} alt={member.name} className="w-full h-full rounded-full object-cover" />
                   </div>
                   <div className="flex justify-center gap-1 mb-4 text-[#C07748]">
                      {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                   </div>
                   <p className="text-[#F5EBDD]/80 text-lg italic font-light mb-6 leading-relaxed">"{member.bio}"</p>
                   <h3 className="font-serif text-xl text-[#F5EBDD]">{member.name}</h3>
                   <div className="text-[#F5EBDD]/40 text-xs uppercase tracking-widest font-medium mt-1">{member.role}</div>
                </motion.div>
              ))}
           </div>
        </Section>

        {/* 7. ACADÉMIE / ATELIERS (New Relevant Section) */}
        <Section className="text-center pb-32">
            <div className="grid md:grid-cols-2 gap-12 items-center bg-[#1A120D] p-12 rounded-[3rem] border border-[#F5EBDD]/5">
               <div className="text-left space-y-6">
                  <span className="text-[#C07748] font-medium tracking-wide uppercase text-xs">Exclusivité</span>
                  <h2 className="font-serif text-5xl text-[#F5EBDD] leading-tight">L'Académie du Café</h2>
                  <p className="text-[#F5EBDD]/70 text-lg font-light leading-relaxed">
                     Envie d'aller plus loin ? Participez à nos ateliers de dégustation et de Latte Art. 
                     Apprenez les secrets de l'extraction parfaite avec nos baristas champions.
                  </p>
                  <ul className="space-y-3 text-[#F5EBDD]/60 text-sm">
                     <li className="flex items-center gap-3"><Star className="w-4 h-4 text-[#C07748]"/> Initiation au Cupping</li>
                     <li className="flex items-center gap-3"><Star className="w-4 h-4 text-[#C07748]"/> Masterclass Espresso</li>
                     <li className="flex items-center gap-3"><Star className="w-4 h-4 text-[#C07748]"/> Atelier Latte Art</li>
                  </ul>
                  <div className="pt-6">
                     <Link to="/contact" className="inline-block px-8 py-3 bg-[#C07748] text-[#2B1E16] rounded-full font-bold uppercase tracking-widest hover:bg-[#F5EBDD] transition-colors">
                        Rejoindre l'Académie
                     </Link>
                  </div>
               </div>
               <div className="relative h-[400px] rounded-2xl overflow-hidden hidden md:block">
                  <img src={heroCoffee} alt="Atelier Café" className="absolute inset-0 w-full h-full object-cover opacity-80 hover:scale-105 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1A120D] via-transparent to-transparent"></div>
               </div>
            </div>
        </Section>
      </main>

      <div className="relative z-10">
        <Footer />
      </div>
      <FloatingCTA />
    </div>
  );
};

export default About;


