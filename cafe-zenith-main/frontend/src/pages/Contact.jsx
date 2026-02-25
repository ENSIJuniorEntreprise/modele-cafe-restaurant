import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle, Instagram, Facebook, Twitter } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingCTA } from "@/components/FloatingCTA";
import { useToast } from "@/hooks/use-toast";
import useBackground from "@/hooks/useBackground";
import cafeInterior from "@/assets/cafe-interior.jpg";

const contactInfo = [
    {
        icon: MapPin,
        title: "Nous Trouver",
        details: ["123 Rue de l'Artisanat", "Les Berges du Lac, Tunis"],
        action: { label: "Voir l'itinéraire", href: "https://maps.google.com" },
    },
    {
        icon: Phone,
        title: "Nous Appeler",
        details: ["(123) 456-7890", "+216 71 000 000"],
        action: { label: "Appeler", href: "tel:+1234567890" },
    },
    {
        icon: Mail,
        title: "Nous Écrire",
        details: ["bonjour@cafezenith.com", "event@cafezenith.com"],
        action: { label: "Envoyer un email", href: "mailto:bonjour@cafezenith.com" },
    },
];

const hours = [
    { day: "Lundi - Vendredi", time: "7:00 - 22:00" },
    { day: "Samedi", time: "8:00 - 23:00" },
    { day: "Dimanche", time: "8:00 - 23:00" },
];

const Contact = () => {
    // useBackground(cafeInterior);
    const { toast } = useToast();
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        
        try {
            const response = await fetch('/api/messages', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    fullName: formData.name,
                    email: formData.email,
                    subject: formData.subject,
                    message: formData.message
                }),
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || 'Erreur lors de l\'envoi du message');
            }

            setIsSubmitting(false);
            setIsSubmitted(true);
            setFormData({ name: "", email: "", subject: "", message: "" });
            toast({
                title: "Message Envoyé !",
                description: "Nous avons bien reçu votre message et reviendrons vers vous très vite.",
                className: "bg-[#2B1E16] text-[#F5EBDD] border border-[#C07748]/30"
            });
        } catch (error) {
            console.error("Failed to send message", error);
            setIsSubmitting(false);
            toast({
                variant: "destructive",
                title: "Erreur",
                description: error.message || "Impossible d'envoyer le message.",
            });
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    return (
    <div className="min-h-screen relative bg-[#2B1E16] text-[#F5EBDD] overflow-hidden">
      {/* Global Home Background */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <motion.img
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          src={cafeInterior}
          alt="Artisan coffee"
          className="w-full h-full object-cover opacity-60 brightness-[0.8] blur-sm"
        />
        <div className="absolute inset-0 bg-[#2B1E16]/30 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2B1E16] via-transparent to-[#2B1E16]/50" />
      </div>

      <div className="relative z-10">
      <Navbar />

      <main className="pt-32 pb-20 px-6 container mx-auto bg-transparent">
        {/* Header */}
        <section className="mx-auto px-0 mb-16">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-center max-w-3xl mx-auto">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold tracking-widest uppercase bg-[#C07748]/10 text-[#C07748] mb-8 border border-[#C07748]/20">
              <MapPin className="w-3 h-3 text-[#C07748]"/>
              Contact
            </span>
            <h1 className="font-serif text-5xl md:text-7xl font-medium mb-8 text-[#F5EBDD]">
              Restons en <span className="text-[#C07748] italic">Lien</span>
            </h1>
            <p className="text-xl text-[#F5EBDD]/60 leading-relaxed font-light">
              Une question, une suggestion ou simplement envie de partager votre expérience ?
              Notre équipe est à votre écoute pour rendre chaque visite exceptionnelle.
            </p>
          </motion.div>
        </section>

        {/* Contact Cards */}
        <section className="mx-auto mb-16 max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {contactInfo.map((info, index) => (
              <motion.div 
                key={info.title} 
                initial={{ opacity: 0, y: 30 }} 
                animate={{ opacity: 1, y: 0 }} 
                transition={{ delay: index * 0.1 }} 
                className="bg-[#2B1E16]/40 backdrop-blur-md border border-[#F5EBDD]/10 rounded-2xl p-8 hover:border-[#C07748]/50 transition-all group"
              >
                <div className="w-12 h-12 rounded-full bg-[#C07748]/10 flex items-center justify-center mb-6 group-hover:bg-[#C07748] transition-colors duration-300">
                    <info.icon className="w-6 h-6 text-[#C07748] group-hover:text-[#2B1E16] transition-colors duration-300" />
                </div>
                <h3 className="font-serif text-2xl mb-4 text-[#F5EBDD]">{info.title}</h3>
                <div className="space-y-2 mb-8">
                    {info.details.map((line, i) => (
                        <p key={i} className="text-[#F5EBDD]/70 font-light">{line}</p>
                    ))}
                </div>
                <a 
                    href={info.action.href}
                    className="inline-flex items-center text-[#C07748] font-bold text-xs uppercase tracking-widest hover:text-[#F5EBDD] transition-colors"
                >
                    {info.action.label}
                </a>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Form and Hours Section */}
        <section className="mx-auto max-w-7xl">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                
                {/* Contact Form */}
                <motion.div 
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="lg:col-span-2 bg-[#2B1E16]/40 backdrop-blur-md border border-[#F5EBDD]/10 rounded-3xl p-8 md:p-12"
                >
                    <h2 className="font-serif text-3xl mb-8 flex items-center gap-3 text-[#F5EBDD]">
                        <Send className="w-6 h-6 text-[#C07748]" />
                        Envoyez-nous un message
                    </h2>

                    {isSubmitted ? (
                        <div className="flex flex-col items-center justify-center h-64 text-center">
                            <div className="w-16 h-16 bg-[#C07748]/20 rounded-full flex items-center justify-center mb-6 text-[#C07748]">
                                <CheckCircle className="w-8 h-8" />
                            </div>
                            <h3 className="text-2xl font-serif text-[#F5EBDD] mb-2">Message Envoyé !</h3>
                            <p className="text-[#F5EBDD]/60 max-w-sm">
                                Merci de nous avoir contactés. Nous reviendrons vers vous dans les plus brefs délais.
                            </p>
                            <button 
                                onClick={() => setIsSubmitted(false)}
                                className="mt-8 text-[#C07748] hover:text-[#F5EBDD] text-sm font-bold uppercase tracking-widest underline transition-colors"
                            >
                                Envoyer un autre message
                            </button>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-xs font-bold uppercase tracking-widest text-[#F5EBDD]/60 mb-2">Nom</label>
                                    <input 
                                        type="text" 
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        className="w-full bg-[#1A120D]/60 border border-[#F5EBDD]/10 rounded-xl px-4 py-3 text-[#F5EBDD] placeholder:text-[#F5EBDD]/20 focus:outline-none focus:ring-1 focus:ring-[#C07748]/50 focus:border-[#C07748]/50 transition-all"
                                        placeholder="Votre nom"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold uppercase tracking-widest text-[#F5EBDD]/60 mb-2">Email</label>
                                    <input 
                                        type="email" 
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        className="w-full bg-[#1A120D]/60 border border-[#F5EBDD]/10 rounded-xl px-4 py-3 text-[#F5EBDD] placeholder:text-[#F5EBDD]/20 focus:outline-none focus:ring-1 focus:ring-[#C07748]/50 focus:border-[#C07748]/50 transition-all"
                                        placeholder="votre@email.com"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-xs font-bold uppercase tracking-widest text-[#F5EBDD]/60 mb-2">Sujet</label>
                                <input 
                                    type="text" 
                                    name="subject"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    required
                                    className="w-full bg-[#1A120D]/60 border border-[#F5EBDD]/10 rounded-xl px-4 py-3 text-[#F5EBDD] placeholder:text-[#F5EBDD]/20 focus:outline-none focus:ring-1 focus:ring-[#C07748]/50 focus:border-[#C07748]/50 transition-all"
                                    placeholder="De quoi s'agit-il ?"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold uppercase tracking-widest text-[#F5EBDD]/60 mb-2">Message</label>
                                <textarea 
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                    rows={5}
                                    className="w-full bg-[#1A120D]/60 border border-[#F5EBDD]/10 rounded-xl px-4 py-3 text-[#F5EBDD] placeholder:text-[#F5EBDD]/20 focus:outline-none focus:ring-1 focus:ring-[#C07748]/50 focus:border-[#C07748]/50 transition-all resize-none"
                                    placeholder="Dites-nous tout..."
                                />
                            </div>
                            <div className="flex justify-end">
                                <button 
                                    type="submit" 
                                    disabled={isSubmitting}
                                    className="px-8 py-4 bg-[#C07748] text-[#1A120D] rounded-full font-bold uppercase tracking-widest disabled:opacity-50 flex items-center gap-3 hover:bg-[#F5EBDD] hover:text-[#1A120D] transition-all shadow-[0_0_20px_rgba(192,119,72,0.3)]"
                                >
                                    {isSubmitting ? "Envoi..." : "Envoyer le message"}
                                    {!isSubmitting && <Send className="w-4 h-4" />}
                                </button>
                            </div>
                        </form>
                    )}
                </motion.div>

                {/* Hours & Map Placeholder */}
                <div className="space-y-8">
                     {/* Hours */}
                    <motion.div 
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="bg-[#1A120D]/80 backdrop-blur-md border border-[#F5EBDD]/10 rounded-3xl p-8"
                    >
                        <h3 className="font-serif text-2xl mb-6 flex items-center gap-3 text-[#F5EBDD]">
                            <Clock className="w-6 h-6 text-[#C07748]" />
                            Horaires d'Ouverture
                        </h3>
                        <div className="space-y-4">
                            {hours.map((item, index) => (
                                <div key={index} className="flex justify-between items-center border-b border-[#F5EBDD]/5 pb-4 last:border-0 last:pb-0">
                                    <span className="text-[#F5EBDD]/80">{item.day}</span>
                                    <span className="font-bold text-[#C07748]">{item.time}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Socials */}
                    <motion.div 
                         initial={{ opacity: 0, x: 30 }}
                         whileInView={{ opacity: 1, x: 0 }}
                         viewport={{ once: true }}
                         transition={{ delay: 0.2 }}
                         className="bg-[#C07748] rounded-3xl p-8 text-[#1A120D]"
                    >
                        <h3 className="font-serif text-2xl mb-2">Suivez-nous</h3>
                        <p className="mb-6 opacity-80 text-sm">Découvrez nos coulisses, nos nouveautés et la communauté Zénith.</p>
                        <div className="flex gap-4">
                            <a href="#" className="w-10 h-10 bg-[#1A120D]/10 rounded-full flex items-center justify-center hover:bg-[#1A120D] hover:text-[#C07748] transition-colors">
                                <Instagram className="w-5 h-5" />
                            </a>
                            <a href="#" className="w-10 h-10 bg-[#1A120D]/10 rounded-full flex items-center justify-center hover:bg-[#1A120D] hover:text-[#C07748] transition-colors">
                                <Facebook className="w-5 h-5" />
                            </a>
                            <a href="#" className="w-10 h-10 bg-[#1A120D]/10 rounded-full flex items-center justify-center hover:bg-[#1A120D] hover:text-[#C07748] transition-colors">
                                <Twitter className="w-5 h-5" />
                            </a>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>

      </main>

      <div className="relative z-10">
        <Footer />
      </div>
      <FloatingCTA />
     </div>
    </div>
  );
};

export default Contact;
