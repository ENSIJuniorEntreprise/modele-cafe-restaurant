import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Sparkles, Search, Filter, Plus, Minus, ShoppingBag, ArrowRight, UtensilsCrossed, X } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { useToast } from "@/hooks/use-toast";
import { Footer } from "@/components/layout/Footer";
import { FloatingCTA } from "@/components/FloatingCTA";
import { menuData } from "@/data/menuData";
import useBackground from "@/hooks/useBackground";
import coffeeImage from "@/assets/coffee-latte.jpg";
import breakfastImage from "@/assets/dish-breakfast.jpg";
import dessertImage from "@/assets/dessert-chocolate.jpg";
import cafeInterior from "@/assets/cafe-interior.jpg";

// Specific Item Images
import coffeeBlack from "@/assets/coffee-black.png";
import coffeeLatteMug from "@/assets/coffee-latte-mug.webp";
import coffeeMocha from "@/assets/coffee-mocha.avif";
import drinkCitrus from "@/assets/drink-citrus.webp";
import drinkOrange from "@/assets/drink-orange.avif";
import drinkLemonade from "@/assets/drink-lemonade.avif";
import coffeeBrulot from "@/assets/coffee-brulot.jpg";
import coffeeAutumn from "@/assets/coffee-autumn.jpg";
import bowlHealthy from "@/assets/bowl-healthy.webp";
import cakeImage from "@/assets/image.jpg";
import cappuccinoImg from "@/assets/hot-cup-cappuccino-with-cinnamon.jpg";

// Map categories to images/icons
const categoryImages = {
  coffee: coffeeImage,
  breakfast: breakfastImage,
  dessert: dessertImage,
  cold: coffeeImage,
  lunch: breakfastImage 
};

// Map specific items to images
const itemImages = {
  "espresso": coffeeBlack,
  "latte": coffeeLatteMug,
  "cappuccino": cappuccinoImg,
  "mocha": coffeeMocha,
  "chai": coffeeAutumn,
  "matcha": coffeeImage, // Default for now or use autumn
  "cold-brew": coffeeBrulot,
  "iced-latte": drinkLemonade,
  "fresh-juice": drinkOrange,
  "smoothie": drinkCitrus,
  "granola-bowl": bowlHealthy,
  "french-toast": cakeImage,
  // Fallbacks will use category images
};

const MenuItemCard = ({ item, index, quantity, onAdd, onRemove }) => {
  return (
    <motion.div 
      layout
      initial={{ opacity: 0, scale: 0.95 }} 
      animate={{ opacity: 1, scale: 1 }} 
      exit={{ opacity: 0, scale: 0.95 }} 
      transition={{ duration: 0.3, delay: index * 0.05 }} 
      className={`group relative p-4 pl-4 sm:p-6 bg-[#2B1E16]/40 backdrop-blur-md border rounded-xl transition-all duration-300 overflow-hidden hover:shadow-[0_0_30px_rgba(192,119,72,0.1)] ${quantity > 0 ? 'border-[#C07748] ring-1 ring-[#C07748]/50 bg-[#C07748]/10' : 'border-[#F5EBDD]/10 hover:border-[#C07748]/50'}`}
    >
        {/* Hover Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#C07748]/0 to-[#C07748]/5 group-hover:to-[#C07748]/10 transition-all duration-500"></div>

        <div className="relative z-10 flex gap-6 items-center">
             {/* Product Image */}
             <div className="w-24 h-24 sm:w-28 sm:h-28 shrink-0 rounded-lg overflow-hidden border border-[#F5EBDD]/10 relative group-hover:border-[#C07748]/50 transition-colors shadow-lg">
                <img 
                    src={itemImages[item.id] || categoryImages[item.category] || categoryImages.coffee} 
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                {quantity > 0 && (
                    <div className="absolute inset-0 bg-black/60 flex items-center justify-center backdrop-blur-sm">
                        <span className="text-2xl font-bold text-[#F5EBDD]">{quantity}</span>
                    </div>
                )}
            </div>

            {/* Content */}
            <div className="flex-1 w-full flex flex-col justify-center">
                  <div className="flex justify-between items-start mb-2">

                    <h3 className="font-serif text-2xl text-[#F5EBDD] group-hover:text-[#C07748] transition-colors">
                        {item.name}
                    </h3>
                    <div className="text-xl font-bold text-[#C07748] font-serif whitespace-nowrap ml-4">
                        {item.price.toFixed(2)}€
                    </div>
                </div>

                <p className="text-[#F5EBDD]/60 font-light leading-relaxed mb-4 text-sm">
                    {item.description}
                </p>

                <div className="flex justify-between items-end">
                    {/* Badges */}
                    <div className="flex flex-wrap gap-2">
                        {item.isChefChoice && (
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-medium tracking-widest uppercase bg-[#C07748]/20 text-[#C07748] border border-[#C07748]/20">
                                <Star className="w-3 h-3 fill-current" />
                                Signature
                            </span>
                        )}
                        {item.isPopular && (
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-medium tracking-widest uppercase bg-[#F5EBDD]/10 text-[#F5EBDD]/80 border border-[#F5EBDD]/10">
                                <Sparkles className="w-3 h-3" />
                                Favori
                            </span>
                        )}
                    </div>
                    
                    {/* Controls */}
                    <div className="flex items-center gap-3">
                        {quantity > 0 ? (
                            <div className="flex items-center bg-[#2B1E16] rounded-full border border-[#C07748] overflow-hidden shadow-lg z-20 relative">
                                <button 
                                    onClick={(e) => { e.stopPropagation(); onRemove(item); }}
                                    className="p-2 hover:bg-[#C07748]/20 text-[#F5EBDD] transition-colors"
                                >
                                    <Minus className="w-4 h-4" />
                                </button>
                                <span className="font-bold text-[#C07748] w-6 text-center text-sm">{quantity}</span>
                                <button 
                                    onClick={(e) => { e.stopPropagation(); onAdd(item); }}
                                    className="p-2 hover:bg-[#C07748]/20 text-[#F5EBDD] transition-colors"
                                >
                                    <Plus className="w-4 h-4" />
                                </button>
                            </div>
                        ) : (
                            <button 
                                onClick={(e) => { e.stopPropagation(); onAdd(item); }}
                                className="px-5 py-2 z-20 relative bg-[#F5EBDD]/5 hover:bg-[#C07748] text-[#F5EBDD] hover:text-[#1A120D] border border-[#F5EBDD]/20 hover:border-[#C07748] rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300"
                            >
                                Ajouter
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    </motion.div>
  );
};


const Menu = () => {
  useBackground(cafeInterior);
  const { toast } = useToast();
  const [activeCategory, setActiveCategory] = useState("all");
  const [activeSubCategory, setActiveSubCategory] = useState("all"); 
  const [searchQuery, setSearchQuery] = useState("");
  const [showPopularOnly, setShowPopularOnly] = useState(false);
  const [cart, setCart] = useState({});
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const [tableNumber, setTableNumber] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [guestsCount, setGuestsCount] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const addToCart = (item) => {
    setCart(prev => {
        const existing = prev[item.id];
        return {
            ...prev,
            [item.id]: {
                ...item,
                quantity: (existing?.quantity || 0) + 1
            }
        };
    });
  };

  const removeFromCart = (item) => {
    setCart(prev => {
        const existing = prev[item.id];
        if (!existing) return prev;
        if (existing.quantity === 1) {
            const newCart = { ...prev };
            delete newCart[item.id];
            return newCart;
        }
        return {
            ...prev,
            [item.id]: {
                ...existing,
                quantity: existing.quantity - 1
            }
        };
    });
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    if (!tableNumber || !customerName) return;

    setIsSubmitting(true);
    
    try {
        const orderItems = Object.values(cart).map(item => ({
            name: item.name,
            quantity: item.quantity,
            price: item.price
        }));

        const response = await fetch('/api/orders', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                tableNumber,
                customerName,
                guestsCount,
                items: orderItems,
                totalPrice
            }),
        });

        if (!response.ok) {
            throw new Error('Erreur lors de la commande');
        }

        toast({
            title: "Commande Groupée Envoyée ! 🚀",
            description: `Merci ${customerName} ! La commande pour la table ${tableNumber} est en cuisine.`,
            className: "bg-[#2B1E16] text-[#F5EBDD] border border-[#C07748]/30"
        });

        setCart({});
        setTableNumber("");
        setCustomerName("");
        setGuestsCount(1);
        setIsOrderModalOpen(false);
    } catch (error) {
        console.error(error);
        toast({
            title: "Erreur",
            description: "Impossible d'envoyer la commande au serveur.",
            variant: "destructive",
        });
    } finally {
        setIsSubmitting(false);
    }
  };
  
  const totalItems = Object.values(cart).reduce((acc, item) => acc + item.quantity, 0);
  const totalPrice = Object.values(cart).reduce((acc, item) => acc + (item.price * item.quantity), 0);


  // Flatten items for filtering
  const allItems = menuData.flatMap(cat => cat.items.map(item => ({...item, category: cat.id})));

  const filteredItems = allItems.filter(item => {
    // 1. Category Filter
    if (activeCategory !== "all" && item.category !== activeCategory) return false;
    
    // 2. Search Filter
    if (searchQuery) {
        const query = searchQuery.toLowerCase();
        if (!item.name.toLowerCase().includes(query) && !item.description.toLowerCase().includes(query)) return false;
    }

    // 3. Popular Filter
    if (showPopularOnly && !item.isPopular && !item.isChefChoice) return false;

    return true;
  });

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

      <main className="pt-32 pb-24 px-6 md:px-12 container mx-auto">
        
        {/* Header */}
        <div className="text-center mb-16 max-w-4xl mx-auto mt-12">
            <span className="text-[#C07748] font-medium tracking-[0.2em] uppercase text-xs block mb-4">Notre Carte</span>
            <h1 className="font-serif text-6xl md:text-8xl font-medium text-[#F5EBDD] mb-8 leading-tight">
              L&apos;Art de la <span className="italic text-[#C07748]">Dégustation</span>
            </h1>
            <p className="text-[#F5EBDD]/60 text-lg font-light leading-relaxed max-w-2xl mx-auto">
              Une sélection méticuleuse de cafés de spécialité, de douceurs artisanales et de créations saisonnières.
            </p>
        </div>

        {/* Controls Section (Search & Filter) */}
        <div className="max-w-4xl mx-auto mb-12 flex flex-col md:flex-row gap-6 items-center">
            {/* Search Bar */}
            <div className="relative flex-1 w-full">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#F5EBDD]/30" />
                <input 
                    type="text" 
                    placeholder="Rechercher un délice..." 
                    value={searchQuery} 
                    onChange={(e) => setSearchQuery(e.target.value)} 
                    className="w-full bg-[#2B1E16]/60 border border-[#F5EBDD]/10 rounded-full px-12 py-3 text-[#F5EBDD] placeholder:text-[#F5EBDD]/30 focus:outline-none focus:border-[#C07748]/50 focus:ring-1 focus:ring-[#C07748]/50 transition-all" 
                />
            </div>

            {/* Popular Toggle */}
            <button 
                onClick={() => setShowPopularOnly(!showPopularOnly)} 
                className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold text-xs uppercase tracking-widest transition-all duration-300 border ${
                    showPopularOnly
                    ? "bg-[#C07748] border-[#C07748] text-[#1A120D]"
                    : "bg-transparent border-[#F5EBDD]/20 text-[#F5EBDD]/60 hover:border-[#C07748] hover:text-[#C07748]"
                }`}
            >
                <Sparkles className="w-4 h-4" />
                Populaires
            </button>
        </div>

        {/* Category Navigation */}
        <div className="flex flex-wrap justify-center gap-4 mb-20">
            <button
                onClick={() => setActiveCategory("all")}
                className={`px-8 py-3 rounded-full text-xs uppercase tracking-widest font-bold transition-all duration-300 border ${
                    activeCategory === "all" 
                    ? "bg-[#F5EBDD] border-[#F5EBDD] text-[#1A120D]" 
                    : "bg-transparent border-[#F5EBDD]/20 text-[#F5EBDD]/60 hover:border-[#F5EBDD] hover:text-[#F5EBDD]"
                }`}
            >
                Tout Voir
            </button>
            {menuData.map((category) => (
                <button
                    key={category.id}
                    onClick={() => setActiveCategory(category.id)}
                    className={`px-8 py-3 rounded-full text-xs uppercase tracking-widest font-bold transition-all duration-300 border ${
                        activeCategory === category.id 
                        ? "bg-[#C07748] border-[#C07748] text-[#1A120D]" 
                        : "bg-transparent border-[#F5EBDD]/20 text-[#F5EBDD]/60 hover:border-[#C07748] hover:text-[#C07748]"
                    }`}
                >
                    {category.name}
                </button>
            ))}
        </div>

        {/* Menu Grid */}
        <motion.div 
            layout
            className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto"
        >
            <AnimatePresence mode="popLayout">
                {filteredItems.length > 0 ? (
                    filteredItems.map((item, index) => (
                        <MenuItemCard 
                            key={item.id} 
                            item={item} 
                            index={index} 
                            quantity={cart[item.id]?.quantity || 0}
                            onAdd={addToCart}
                            onRemove={removeFromCart}
                        />
                    ))
                ) : (
                    <motion.div 
                        initial={{ opacity: 0 }} 
                        animate={{ opacity: 1 }} 
                        className="col-span-2 text-center py-20"
                    >
                        <p className="text-[#F5EBDD]/40 text-lg italic">Aucun résultat trouvé pour votre recherche.</p>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>

        {/* Dietary Info */}
        <div className="mt-24 text-center border-t border-[#F5EBDD]/10 pt-12 max-w-2xl mx-auto">
           <p className="text-[#F5EBDD]/40 text-sm italic">
             * Options végétales (Lait d&apos;avoine, amande, soja) disponibles sans supplément.
             <br/>
             Nos pâtisseries sont préparées chaque matin dans notre atelier.
           </p>
        </div>

      </main>

      <AnimatePresence>
        {totalItems > 0 && (
            <motion.div 
                initial={{ y: 100 }}
                animate={{ y: 0 }}
                exit={{ y: 100 }}
                className="fixed bottom-0 left-0 right-0 z-50 bg-[#1A120D] border-t border-[#C07748]/30 p-4 shadow-2xl"
            >
                <div className="container mx-auto max-w-5xl flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="bg-[#C07748] p-3 rounded-full text-[#1A120D]">
                            <ShoppingBag className="w-5 h-5" />
                        </div>
                        <div>
                            <p className="text-[#F5EBDD] font-bold text-lg">{totalItems} articles sélectionnés</p>
                            <p className="text-[#C07748] text-sm font-medium">Total: {totalPrice.toFixed(2)}€</p>
                        </div>
                    </div>
                    
                    <button 
                        onClick={() => setIsOrderModalOpen(true)}
                        className="bg-[#C07748] hover:bg-[#F5EBDD] hover:text-[#2B1E16] text-[#1A120D] px-6 py-3 rounded-full font-bold uppercase tracking-wider flex items-center gap-2 transition-all"
                    >
                        <UtensilsCrossed className="w-4 h-4" />
                        Commander
                    </button>
                </div>
            </motion.div>
        )}
      </AnimatePresence>

      {/* Table Selection Modal */}
      <AnimatePresence>
        {isOrderModalOpen && (
            <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
                onClick={() => setIsOrderModalOpen(false)}
            >
                <motion.div 
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.9, opacity: 0 }}
                    onClick={(e) => e.stopPropagation()}
                    className="bg-[#2B1E16] border border-[#C07748]/30 p-8 rounded-2xl w-full max-w-md shadow-2xl relative"
                >
                    <button 
                        onClick={() => setIsOrderModalOpen(false)}
                        className="absolute top-4 right-4 text-[#F5EBDD]/50 hover:text-[#C07748] transition-colors"
                    >
                        <X className="w-6 h-6" />
                    </button>

                    <h2 className="font-serif text-3xl text-[#F5EBDD] mb-2 text-center">Commande Groupée</h2>
                    <p className="text-[#F5EBDD]/60 text-center mb-8 text-sm">Une seule personne par table valide la commande pour tout le monde.</p>

                    <form onSubmit={handlePlaceOrder} className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-bold uppercase tracking-widest text-[#C07748] mb-2 text-center">Table N°</label>
                                <input 
                                    type="number" 
                                    min="1"
                                    max="50"
                                    value={tableNumber}
                                    onChange={(e) => setTableNumber(e.target.value)}
                                    placeholder="ex: 12"
                                    autoFocus
                                    className="w-full text-center text-2xl font-serif font-bold bg-[#1A120D] border-2 border-[#C07748]/20 rounded-xl py-3 text-[#F5EBDD] placeholder:text-[#F5EBDD]/10 focus:outline-none focus:border-[#C07748] transition-all"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold uppercase tracking-widest text-[#C07748] mb-2 text-center">Non. Personnes</label>
                                <input 
                                    type="number" 
                                    min="1"
                                    max="12"
                                    value={guestsCount}
                                    onChange={(e) => setGuestsCount(e.target.value)}
                                    className="w-full text-center text-2xl font-serif font-bold bg-[#1A120D] border-2 border-[#C07748]/20 rounded-xl py-3 text-[#F5EBDD] placeholder:text-[#F5EBDD]/10 focus:outline-none focus:border-[#C07748] transition-all"
                                    required
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-bold uppercase tracking-widest text-[#C07748] mb-2">Nom du Responsable</label>
                            <input 
                                type="text" 
                                value={customerName}
                                onChange={(e) => setCustomerName(e.target.value)}
                                placeholder="Votre nom"
                                className="w-full bg-[#1A120D] border border-[#F5EBDD]/10 rounded-xl px-4 py-3 text-[#F5EBDD] placeholder:text-[#F5EBDD]/20 focus:outline-none focus:border-[#C07748] transition-all"
                                required
                            />
                        </div>

                        <div className="bg-[#1A120D]/50 rounded-xl p-4 border border-[#F5EBDD]/5 mt-4">
                            <div className="flex justify-between items-center mb-2">
                                <span className="text-[#F5EBDD]/60 text-sm">Articles</span>
                                <span className="text-[#F5EBDD] font-bold">{totalItems}</span>
                            </div>
                            <div className="flex justify-between items-center text-lg">
                                <span className="text-[#F5EBDD]/60">Total à payer</span>
                                <span className="text-[#C07748] font-bold">{totalPrice.toFixed(2)}€</span>
                            </div>
                        </div>

                        <button 
                            type="submit"
                            disabled={isSubmitting || !tableNumber || !customerName}

                            className="w-full bg-[#C07748] hover:bg-[#F5EBDD] hover:text-[#2B1E16] text-[#1A120D] py-4 rounded-xl font-bold uppercase tracking-widest transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg flex items-center justify-center gap-2"
                        >
                            {isSubmitting ? "Envoi en cours..." : "Valider la Commande Groupée"}
                        </button>
                    </form>
                </motion.div>
            </motion.div>
        )}
      </AnimatePresence>

        <Footer />
      </div>
      <FloatingCTA />
    </div>
  );
};

export default Menu;
