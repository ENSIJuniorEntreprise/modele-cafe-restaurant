import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Coffee } from "lucide-react";
import useBackground from "@/hooks/useBackground";
import cafeInterior from "@/assets/cafe-interior.jpg";

const NotFound = () => {
    const location = useLocation();
    useEffect(() => {
        console.error("404 Error: User attempted to access non-existent route:", location.pathname);
    }, [location.pathname]);

    useBackground(cafeInterior);

    return (
    <div className="flex min-h-screen items-center justify-center text-[#F5EBDD] relative overflow-hidden">
      <div className="absolute inset-0 opacity-40 bg-black/30" />
      
      <div className="text-center relative z-10 p-12 glass-dark rounded-3xl border border-[#C07748]/20 max-w-lg mx-6">
        <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-[#C07748]/10 flex items-center justify-center text-[#C07748]">
          <Coffee className="w-10 h-10" />
        </div>
        <h1 className="mb-4 text-6xl font-serif font-bold text-[#C07748]">404</h1>
        <h2 className="text-2xl font-bold mb-4">Page Non Trouvée</h2>
        <p className="mb-8 text-[#F5EBDD]/70">Désolé, la page que vous recherchez semble avoir été déplacée ou n'existe plus.</p>
        <Link to="/" className="inline-flex items-center gap-3 bg-[#C07748] text-[#2B1E16] px-8 py-3 rounded-full font-bold uppercase tracking-widest hover:bg-white transition-all duration-300 transform hover:-translate-y-1">
          Retour à l'accueil
        </Link>
      </div>
    </div>
    );
};
export default NotFound;


