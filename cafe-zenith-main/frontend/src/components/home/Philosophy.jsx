import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import dishImage from "@/assets/dish-breakfast.jpg";

export const Philosophy = () => {
    const stats = [
        { number: "15+", label: "Années d'expertise" },
        { number: "50+", label: "Créations uniques" },
        { number: "100%", label: "Produits frais" },
    ];

    return (
        <section className="relative py-20 md:py-32 overflow-hidden">
            {/* Decorative elements - warm tones */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-[#C07748]/10 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#F5EBDD]/5 rounded-full blur-[100px] pointer-events-none" />
            
            <div className="container-narrow mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                    {/* Image Left - Larger and more interactive */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1 }}
                        className="relative group"
                    >
                        <div className="relative aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl border border-white/10">
                            <motion.img
                                whileHover={{ scale: 1.05 }}
                                transition={{ duration: 0.6 }}
                                src={dishImage}
                                alt="Gastronomie créative"
                                className="w-full h-full object-cover"
                            />
                            {/* Gradient overlay on hover */}
                            <div className="absolute inset-0 bg-gradient-to-t from-[#2B1E16]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        </div>

                        {/* Floating badge */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.5 }}
                            className="absolute -bottom-6 -right-6 bg-[#C07748] text-[#2B1E16] px-8 py-6 rounded-2xl shadow-xl shadow-[#C07748]/20"
                        >
                            <div className="text-4xl font-serif font-semibold">100%</div>
                            <div className="text-sm font-medium tracking-wider uppercase mt-1">Artisanal</div>
                        </motion.div>
                    </motion.div>

                    {/* Content Right */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="space-y-8 pl-0 lg:pl-10"
                    >
                        <div>
                            <motion.span
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="inline-block px-4 py-2 rounded-full text-xs font-medium tracking-[0.2em] uppercase bg-[#C07748]/10 text-[#C07748] border border-[#C07748]/20 mb-6"
                            >
                                NOTRE PHILOSOPHIE
                            </motion.span>

                            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium text-[#F5EBDD] mb-6 leading-tight">
                                L'Art de la{" "}
                                <span className="text-gold-gradient italic">
                                    Gastronomie
                                </span>
                                <br />
                                Créative
                            </h2>

                            <p className="text-[#F5EBDD] text-lg font-normal leading-relaxed mb-8">
                                Chez Artisan, chaque plat est une œuvre d'art. Nous
                                fusionnons les traditions culinaires françaises avec des
                                techniques modernes pour créer des expériences gustatives
                                uniques et mémorables.
                            </p>
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-3 gap-6">
                            {stats.map((stat, index) => (
                                <motion.div
                                    key={stat.label}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                    whileHover={{ scale: 1.05 }}
                                    className="text-center p-4 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-[#C07748]/50 transition-all duration-500 hover:bg-white/10"
                                >
                                    <div className="text-3xl md:text-4xl font-semibold text-[#C07748] mb-2 font-serif">
                                        {stat.number}
                                    </div>
                                    <div className="text-sm text-[#F5EBDD] font-medium">{stat.label}</div>
                                </motion.div>
                            ))}
                        </div>

                        <Link
                            to="/menu"
                            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#C07748] text-white font-bold tracking-wide uppercase text-sm hover:scale-105 hover:shadow-xl hover:shadow-[#C07748]/30 transition-all duration-300 border border-[#F5EBDD]/20"
                        >
                            Découvrir Notre Menu
                            <span>→</span>
                        </Link>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};


