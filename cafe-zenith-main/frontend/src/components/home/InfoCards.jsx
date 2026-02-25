import { motion } from "framer-motion";
import { Clock, MapPin, Star } from "lucide-react";
import heroImage from "@/assets/cafe-interior.jpg";

export const InfoCards = () => {
    const cards = [
        {
            icon: Clock,
            title: "Horaires",
            subtitle: "Lun-Dim: 7h-23h",
        },
        {
            icon: MapPin,
            title: "Localisation",
            subtitle: "Champs-Élysées, Paris",
        },
        {
            icon: Star,
            title: "Excellence",
            subtitle: "4.9/5 - 2000+ avis",
        },
    ];

    return (
        <section className="relative py-12 md:py-16 -mt-20 z-20">
            
            <div className="container-narrow mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {cards.map((card, index) => {
                        const Icon = card.icon;
                        return (
                            <motion.div
                                key={card.title}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: index * 0.15 }}
                                className="bg-white/5 p-8 rounded-2xl text-center transform hover:-translate-y-2 transition-transform duration-500 border border-white/10 backdrop-blur-sm"
                            >
                                <div className="flex-shrink-0 flex justify-center mb-6">
                                    <div className="w-16 h-16 rounded-full bg-[#C07748]/20 flex items-center justify-center border border-[#C07748]/30">
                                        <Icon className="w-8 h-8 text-[#C07748]" />
                                    </div>
                                </div>
                                <div>
                                    <h3 className="font-serif font-semibold text-xl mb-3 text-[#F5EBDD]">{card.title}</h3>
                                    <p className="text-sm text-[#F5EBDD] font-normal tracking-wide">{card.subtitle}</p>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};


