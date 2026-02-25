import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Sparkles, Coffee, Flame } from "lucide-react";
import { menuData as staticMenuStructure } from "@/data/menuData";
import coffeeImage from "@/assets/coffee-latte.jpg";
import breakfastImage from "@/assets/dish-breakfast.jpg";
import dessertImage from "@/assets/dessert-chocolate.jpg";
import useBackground from "@/hooks/useBackground";
import cafeInterior from "@/assets/cafe-interior.jpg";
import api from "@/lib/api";

const itemImages = {
  "espresso": coffeeImage,
// ... existing mapping
};

const QRMenuItem = ({ item, image }) => {
    // If image is a full URL or blob, use it. If it's a relative path starting with 'uploads', prepend '/'.
    // Otherwise fallback to hardcoded images or generic fallback.
    const displayImage = item.image && !item.image.includes('default') 
        ? (item.image.startsWith('http') ? item.image : `/${item.image}`)
        : (itemImages[item.id] || coffeeImage);

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white/5 backdrop-blur-sm border border-white/10 p-4 rounded-xl flex gap-4">
    <div className="flex gap-4 w-full">
      {/* Image */}
      <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 bg-[#2B1E16]">
        <img src={displayImage} alt={item.name} className="w-full h-full object-cover opacity-90" />
      </div>


      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2 mb-1">
          <h3 className="font-serif text-base font-bold text-[#F5EBDD] line-clamp-1">
            {item.name}
          </h3>
          <span className="text-base font-bold text-[#C07748] flex-shrink-0">
            {item.price.toFixed(2)}€
          </span>
        </div>

        <p className="text-xs text-[#F5EBDD]/70 line-clamp-2 mb-2 font-light">
          {item.description}
        </p>

        {/* Badges */}
        <div className="flex items-center gap-2">
          {item.isChefChoice && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wide bg-[#C07748]/20 text-[#C07748] border border-[#C07748]/30">
              <Star className="w-2.5 h-2.5" />
              Choix du Chef
            </span>
          )}
          {item.isPopular && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wide bg-[#F5EBDD]/20 text-[#F5EBDD] border border-[#F5EBDD]/30">
              <Flame className="w-2.5 h-2.5" />
              Populaire
            </span>
          )}
        </div>
      </div>
    </div>
  </motion.div>
  );
};

const QRMenu = () => {
    useBackground(cafeInterior);
    const [selectedCategory, setSelectedCategory] = useState("coffee");
    const [menuData, setMenuData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchMenu = async () => {
            try {
                // Fetch structure first then populate items
                const { data } = await api.get('/menu?pageNumber=1&pageSize=100');
                const allItems = data?.data?.menuItems || [];
                
                // Map API items to our display structure
                const structuredMenu = staticMenuStructure.map(cat => ({
                    ...cat,
                    items: allItems.filter(item => item.category === cat.id && item.isAvailable)
                })).filter(cat => cat.items.length > 0); // Only show categories with items
                
                setMenuData(structuredMenu);
                if (structuredMenu.length > 0) setSelectedCategory(structuredMenu[0].id);
            } catch (err) {
                console.error("Failed to load QR menu", err);
            } finally {
                setLoading(false);
            }
        };
        fetchMenu();
    }, []);

    const activeCategoryData = menuData.find((c) => c.id === selectedCategory);
    if (loading) return <div className="min-h-screen bg-[#1A120D] text-[#F5EBDD] flex items-center justify-center">Chargement du menu...</div>;

  return (
    <div className="min-h-screen text-[#F5EBDD]">
    {/* Header */}
    <motion.header initial={{ y: -50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="sticky top-0 z-50 bg-[#2B1E16]/90 backdrop-blur-md border-b border-[#F5EBDD]/10">
      <div className="px-4 py-4 text-center">
        <div className="flex items-center justify-center gap-2 mb-1">
          <Coffee className="w-5 h-5 text-[#C07748]" />
          <span className="font-serif text-xl font-bold tracking-wide">Zenith</span>
        </div>
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#C07748]/10 text-[#C07748]">
          <Sparkles className="w-2.5 h-2.5" />
          Menu Numérique
        </span>
      </div>
    </motion.header>

    {/* Category Tabs - Sticky */}
    <div className="sticky top-[72px] z-40 bg-[#2B1E16] border-b border-[#F5EBDD]/10 shadow-lg">
      <div className="flex gap-2 overflow-x-auto px-4 py-3 scrollbar-hide">
        {menuData.map((category) => (
          <button key={category.id} onClick={() => setSelectedCategory(category.id)} className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-bold uppercase tracking-wider transition-all duration-300 flex items-center gap-2 ${selectedCategory === category.id
          ? "bg-[#C07748] text-[#2B1E16]"
          : "bg-[#F5EBDD]/5 text-[#F5EBDD]/60 hover:bg-[#F5EBDD]/10"}`}>
          <span>{category.icon}</span>
          <span className="whitespace-nowrap">{category.name.split(" ")[0]}</span>
        </button>
        ))}
      </div>
    </div>

    {/* Menu Items */}
    <main className="px-4 py-6 pb-24">
      <div className="content-panel">
      <AnimatePresence mode="wait">
        {activeCategoryData && (
          <motion.div key={activeCategoryData.id} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.2 }}>
          {/* Category Header */}
          <div className="flex items-center gap-3 mb-6">
            <span className="text-2xl">{activeCategoryData.icon}</span>
            <h2 className="font-serif text-2xl font-bold text-[#F5EBDD]">{activeCategoryData.name}</h2>
          </div>

          <div className="grid gap-4">
            {activeCategoryData.items.map((item, index) => (
              <QRMenuItem key={item._id} item={item} index={index} />
            ))}
          </div>
        </motion.div>
        )}
      </AnimatePresence>
      </div>
    </main>
  </div>
  );
};

export default QRMenu;


