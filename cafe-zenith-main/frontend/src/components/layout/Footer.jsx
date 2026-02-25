import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Coffee, Instagram, Facebook, Twitter, MapPin, Phone, Mail, Clock } from "lucide-react";

export const Footer = () => {
    const currentYear = new Date().getFullYear();
    return (
      <footer className="bg-[#2B1E16] text-[#F5EBDD] border-t border-[#C07748]/20">
        <div className="container-narrow mx-auto px-6 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
            {/* Brand */}
            <div className="space-y-6">
              <Link to="/" className="flex items-center gap-3 group">
                <motion.div whileHover={{ rotate: 15 }} className="w-12 h-12 rounded-full bg-[#C07748] flex items-center justify-center">
                  <Coffee className="w-6 h-6 text-[#2B1E16]"/>
                </motion.div>
                <span className="font-serif text-2xl font-bold tracking-tight text-[#F5EBDD]">
                  Café Zenith
                </span>
              </Link>
              <p className="text-[#F5EBDD]/70 leading-relaxed font-light">
                Création d'expériences café et de moments culinaires d'exception.
                Chaque tasse raconte une histoire de passion et d'élégance.
              </p>
              <div className="flex items-center gap-4">
                {[
                  { icon: Instagram, href: "#" },
                  { icon: Facebook, href: "#" },
                  { icon: Twitter, href: "#" },
                ].map((social, index) => (
                  <motion.a 
                    key={index} 
                    href={social.href} 
                    whileHover={{ scale: 1.1, y: -2 }} 
                    whileTap={{ scale: 0.95 }} 
                    className="w-10 h-10 rounded-full bg-[#F5EBDD]/10 flex items-center justify-center hover:bg-[#C07748] transition-colors group"
                  >
                    <social.icon className="w-5 h-5 text-[#F5EBDD] group-hover:text-[#2B1E16] transition-colors"/>
                  </motion.a>
                ))}
              </div>
            </div>
  
            {/* Quick Links */}
            <div>
              <h4 className="font-serif text-lg font-bold text-[#C07748] mb-6">Explorer</h4>
              <ul className="space-y-4">
                {[
                  { name: "Notre Carte", path: "/menu" },
                  { name: "Réserver", path: "/reservations" },
                  { name: "Notre Histoire", path: "/about" },
                  { name: "Contact", path: "/contact" },
                  { name: "Menu Digital", path: "/qr-menu" },
                ].map((link) => (
                  <li key={link.path}>
                    <Link to={link.path} className="text-[#F5EBDD]/70 hover:text-[#C07748] transition-colors font-light">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
  
            {/* Contact */}
            <div>
              <h4 className="font-serif text-lg font-bold text-[#C07748] mb-6">Contact</h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#C07748] mt-0.5 flex-shrink-0"/>
                  <span className="text-[#F5EBDD]/70 font-light">
                    123 Rue de l'Artisanat<br />
                    Les Berges du Lac, Tunis
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-[#C07748] flex-shrink-0"/>
                  <a href="tel:+1234567890" className="text-[#F5EBDD]/70 hover:text-[#C07748] transition-colors font-light">
                    (123) 456-7890
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-[#C07748] flex-shrink-0"/>
                  <a href="mailto:bonjour@cafezenith.com" className="text-[#F5EBDD]/70 hover:text-[#C07748] transition-colors font-light">
                    bonjour@cafezenith.com
                  </a>
                </li>
              </ul>
            </div>
  
            {/* Hours */}
            <div>
              <h4 className="font-serif text-lg font-bold text-[#C07748] mb-6">Horaires</h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#C07748] mt-0.5 flex-shrink-0"/>
                  <div className="text-[#F5EBDD]/70 font-light">
                    <p className="font-bold text-[#F5EBDD]">Lun - Ven</p>
                    <p>7:00 - 22:00</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#C07748] mt-0.5 flex-shrink-0"/>
                  <div className="text-[#F5EBDD]/70 font-light">
                    <p className="font-bold text-[#F5EBDD]">Sam - Dim</p>
                    <p>8:00 - 23:00</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
  
          {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-[#C07748]/20 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[#F5EBDD]/60 text-sm font-light">
            © {currentYear} Café Zenith. Tous droits réservés.
          </p>
          <div className="flex items-center gap-6 text-sm">
            <a href="#" className="text-[#F5EBDD]/60 hover:text-[#C07748] transition-colors font-light">
              Confidentialité
            </a>
            <a href="#" className="text-[#F5EBDD]/60 hover:text-[#C07748] transition-colors font-light">
              Mentions Légales
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};


