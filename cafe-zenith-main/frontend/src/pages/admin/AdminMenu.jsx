import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Edit2, Trash2, Star, Sparkles, GripVertical, Search, ToggleLeft, ToggleRight, Upload, X } from "lucide-react";
import { menuData as staticMenuStructure } from "@/data/menuData";
import { useToast } from "@/hooks/use-toast";
import api from "@/lib/api";

const AdminMenu = () => {
    const { toast } = useToast();
    // Initialize categories with static structure but empty items
    const [categories, setCategories] = useState(
        staticMenuStructure.map(cat => ({ ...cat, items: [] }))
    );
    const [activeCategory, setActiveCategory] = useState(staticMenuStructure[0].id);
    const [searchQuery, setSearchQuery] = useState("");
    const [editingItem, setEditingItem] = useState(null);
    const [showAddModal, setShowAddModal] = useState(false);
    const [loading, setLoading] = useState(false);
    
    // Form States
    const [formData, setFormData] = useState({
        name: "",
        description: "",
        price: "",
        category: "",
        image: null,
        imagePreview: null,
        isPopular: false,
        isChefChoice: false
    });

    const fetchMenuItems = async () => {
        setLoading(true);
        try {
            // Using a large page size to fetch all items for simplicity in admin view
            const { data } = await api.get('/menu?pageNumber=1&pageSize=100');
            const allItems = data?.data?.menuItems || [];

            // Distribute items into categories
            setCategories(prev => prev.map(cat => ({
                ...cat,
                items: allItems.filter(item => item.category === cat.id)
            })));
        } catch (error) {
            console.error("Failed to fetch menu items", error);
            toast({
                title: "Error",
                description: "Failed to load menu items from server.",
                variant: "destructive",
            });
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchMenuItems();
    }, []);

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setFormData(prev => ({
                ...prev,
                image: file,
                imagePreview: URL.createObjectURL(file)
            }));
        }
    };

    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({ 
            ...prev, 
            [name]: type === 'checkbox' ? checked : value 
        }));
    };

    const resetForm = () => {
        setFormData({
            name: "",
            description: "",
            price: "",
            category: activeCategory,
            image: null,
            imagePreview: null,
            isPopular: false,
            isChefChoice: false
        });
        setEditingItem(null);
        setShowAddModal(false);
    };

    const openEditModal = (item) => {
        setEditingItem(item);
        setFormData({
            name: item.name,
            description: item.description,
            price: item.price,
            category: item.category,
            image: null,
            // If item.image is a path from backend, we might need to prepend base URL if it's relative
            // However, typical setup: if it starts with http use it, else /uploads/...
            imagePreview: item.image && !item.image.startsWith('http') && !item.image.startsWith('blob:') 
                ? `/${item.image}` // Assuming static serve at root or handled via proxy
                : item.image,
            isPopular: item.isPopular || false,
            isChefChoice: item.isChefChoice || false
        });
        setShowAddModal(true);
    };

    const handleSave = async (e) => {
        e.preventDefault();
        
        try {
            const data = new FormData();
            data.append('name', formData.name);
            data.append('description', formData.description);
            data.append('price', formData.price);
            data.append('category', formData.category);
            data.append('isPopular', formData.isPopular);
            data.append('isChefChoice', formData.isChefChoice);
            
            if (formData.image instanceof File) {
                data.append('image', formData.image);
            }

            if (editingItem) {
                await api.put(`/menu/${editingItem._id}`, data, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
                toast({ title: "Item Updated", description: "Changes saved successfully." });
            } else {
                await api.post('/menu', data, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
                toast({ title: "Item Added", description: "New menu item created." });
            }
            
            fetchMenuItems();
            resetForm();
        } catch (error) {
            console.error("Save failed", error);
            toast({
                title: "Error",
                description: error.response?.data?.message || "Failed to save item.",
                variant: "destructive"
            });
        }
    };

    const toggleItemAvailability = async (item) => {
        try {
            await api.put(`/menu/${item._id}`, { isAvailable: !item.isAvailable });
            toast({ title: "Status Updated", description: `Item is now ${!item.isAvailable ? 'Available' : 'Unavailable'}` });
            fetchMenuItems();
        } catch (error) {
            toast({ title: "Error", description: "Failed to update status", variant: "destructive" });
        }
    };

    const toggleFeatured = async (item, type) => {
        try {
            const updates = {};
            if (type === 'popular') updates.isPopular = !item.isPopular;
            if (type === 'chef') updates.isChefChoice = !item.isChefChoice;
            
            await api.put(`/menu/${item._id}`, updates);
            toast({ title: "Updated", description: "Item featured status updated." });
            fetchMenuItems();
        } catch (error) {
            toast({ title: "Error", description: "Failed to update status", variant: "destructive" });
        }
    };

    const deleteItem = async (itemId) => {
        if (!window.confirm("Are you sure you want to delete this item?")) return;
        
        try {
            await api.delete(`/menu/${itemId}`);
            toast({ title: "Item Deleted", description: "Menu item removed permanently." });
            fetchMenuItems();
        } catch (error) {
            toast({ title: "Error", description: "Failed to delete item", variant: "destructive" });
        }
    };

    const currentCategory = categories.find(c => c.id === activeCategory);
    const filteredItems = currentCategory?.items.filter((item) => 
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase())
    ) || [];

    return (<div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-serif font-bold text-cream">Menu Management</h2>
          <p className="text-cream/70 mt-2">Create and edit menu items</p>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-4 w-full md:w-auto">
            <div className="relative flex-1 sm:w-64">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-cream/50"/>
              <input 
                type="text" 
                placeholder="Search menu items..." 
                value={searchQuery} 
                onChange={(e) => setSearchQuery(e.target.value)} 
                className="w-full pl-12 pr-4 py-2 bg-[#251A14] border border-[#3E2D23] rounded-lg text-cream placeholder:text-cream/30 focus:outline-none focus:border-gold"
              />
            </div>

            <button 
                onClick={() => {
                    setFormData({
                        name: "",
                        description: "",
                        price: "",
                        category: activeCategory,
                        image: null,
                        imagePreview: null,
                        isPopular: false,
                        isChefChoice: false
                    });
                    setEditingItem(null);
                    setShowAddModal(true);
                }}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2 bg-gold text-white rounded-lg hover:bg-gold/90 transition-colors shadow-sm"
            >
              <Plus className="w-5 h-5"/>
              Add Item
            </button>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {categories.map((category) => (<button key={category.id} onClick={() => setActiveCategory(category.id)} className={`flex-shrink-0 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 flex items-center gap-2 ${activeCategory === category.id
                ? "bg-gold text-white shadow-md shadow-gold/20"
                : "bg-espresso border border-[#3E2D23] text-cream/70 hover:bg-[#3E2D23]"}`}>
            <span>{category.icon}</span>
            <span>{category.name}</span>
            <span className={`ml-1 px-2 py-0.5 rounded-full text-xs ${activeCategory === category.id ? "bg-white/20" : "bg-white/10"}`}>
              {category.items.length}
            </span>
          </button>))}
      </div>

      {/* Menu Items Table */}
      <div className="bg-espresso border border-[#3E2D23] rounded-xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#3E2D23]/30">
              <tr>
                <th className="text-left p-4 font-medium text-sm text-cream/70">
                  Item
                </th>
                <th className="text-left p-4 font-medium text-sm text-cream/70">
                  Price
                </th>
                <th className="text-left p-4 font-medium text-sm text-cream/70">
                  Status
                </th>
                <th className="text-left p-4 font-medium text-sm text-cream/70">
                  Featured
                </th>
                <th className="text-right p-4 font-medium text-sm text-cream/70">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              <AnimatePresence>
                {loading ? (
                    <tr><td colSpan="5" className="p-8 text-center text-cream/50">Loading menu items...</td></tr>
                ) : filteredItems.length === 0 ? (
                    <tr><td colSpan="5" className="p-8 text-center text-cream/40">No items found in this category.</td></tr>
                ) : (
                filteredItems.map((item, index) => (<motion.tr key={item._id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ delay: index * 0.05 }} className="border-t border-[#3E2D23] hover:bg-[#3E2D23]/20 transition-colors">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <GripVertical className="w-4 h-4 text-cream/40 cursor-grab"/>
                        <div>
                          <p className="font-medium text-cream">{item.name}</p>
                          <p className="text-sm text-cream/60 line-clamp-1 max-w-xs">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <span className="font-semibold text-gold">${Number(item.price).toFixed(2)}</span>
                    </td>
                    <td className="p-4">
                      <button onClick={() => toggleItemAvailability(item)} className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium transition-colors ${item.isAvailable
                ? "bg-emerald-900/20 text-emerald-400 border border-emerald-900/40"
                : "bg-red-900/20 text-red-400 border border-red-900/40"}`}>
                        {item.isAvailable ? (<>
                            <ToggleRight className="w-4 h-4"/>
                            Available
                          </>) : (<>
                            <ToggleLeft className="w-4 h-4"/>
                            Unavailable
                          </>)}
                      </button>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <button onClick={() => toggleFeatured(item, "popular")} className={`p-2 rounded-lg transition-colors ${item.isPopular
                ? "bg-gold/20 text-gold"
                : "bg-[#3E2D23]/50 text-cream/50 hover:text-cream"}`} title="Toggle Popular">
                          <Sparkles className="w-4 h-4"/>
                        </button>
                        <button onClick={() => toggleFeatured(item, "chef")} className={`p-2 rounded-lg transition-colors ${item.isChefChoice
                ? "bg-gold/20 text-gold"
                : "bg-[#3E2D23]/50 text-cream/50 hover:text-cream"}`} title="Toggle Chef's Choice">
                          <Star className="w-4 h-4"/>
                        </button>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center justify-end gap-2">
                        <button onClick={() => openEditModal(item)} className="p-2 rounded-lg bg-[#3E2D23]/50 text-cream/70 hover:text-cream hover:bg-[#3E2D23] transition-colors">
                          <Edit2 className="w-4 h-4"/>
                        </button>
                        <button onClick={() => deleteItem(item._id)} className="p-2 rounded-lg bg-red-900/20 text-red-400 hover:bg-red-900/30 transition-colors">
                          <Trash2 className="w-4 h-4"/>
                        </button>
                      </div>
                    </td>
                  </motion.tr>))
                )}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      </div>

      {/* Add/Edit Modal */}
      {(showAddModal || editingItem) && (<motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => {
                setShowAddModal(false);
                setEditingItem(null);
            }}>
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} onClick={(e) => e.stopPropagation()} className="bg-espresso border border-[#3E2D23] rounded-xl p-8 w-full max-w-lg shadow-xl max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
                <h2 className="font-serif text-2xl font-bold text-cream">
                {editingItem ? "Edit Item" : "Add New Item"}
                </h2>
                <button onClick={() => setShowAddModal(false)} className="text-cream/50 hover:text-cream">
                    <X className="w-6 h-6" />
                </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2 text-cream/80">Image</label>
                <div className="flex items-center justify-center w-full">
                    <label className="flex flex-col items-center justify-center w-full h-40 border-2 border-dashed border-[#3E2D23] rounded-lg cursor-pointer bg-[#251A14] hover:bg-[#3E2D23]/30 transition-colors hover:border-gold/50 relative overflow-hidden">
                        {formData.imagePreview ? (
                            <div className="relative w-full h-full group">
                                <img src={formData.imagePreview} alt="Preview" className="w-full h-full object-cover" />
                                <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                    <p className="text-white text-sm font-medium flex items-center gap-2">
                                        <Upload className="w-4 h-4"/> Change Image
                                    </p>
                                </div>
                            </div>
                        ) : (
                            <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                <Upload className="w-8 h-8 mb-3 text-cream/40" />
                                <p className="mb-2 text-sm text-cream/60">
                                    <span className="font-semibold text-gold">Click to upload</span> or drag and drop
                                </p>
                                <p className="text-xs text-cream/40">SVG, PNG, JPG or GIF (MAX. 2MB)</p>
                            </div>
                        )}
                        <input type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
                    </label>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2 text-cream/80">Name</label>
                <input 
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Item name" 
                    className="w-full px-4 py-2 bg-[#251A14] border border-[#3E2D23] rounded-lg text-cream placeholder:text-cream/30 focus:outline-none focus:border-gold"
                    required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2 text-cream/80">Description</label>
                <textarea 
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    placeholder="Item description" 
                    rows={3} 
                    className="w-full px-4 py-2 bg-[#251A14] border border-[#3E2D23] rounded-lg text-cream placeholder:text-cream/30 focus:outline-none focus:border-gold resize-none"
                    required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2 text-cream/80">Price ($)</label>
                  <input 
                    type="number" 
                    name="price"
                    step="0.01" 
                    value={formData.price}
                    onChange={handleInputChange}
                    placeholder="0.00" 
                    className="w-full px-4 py-2 bg-[#251A14] border border-[#3E2D23] rounded-lg text-cream placeholder:text-cream/30 focus:outline-none focus:border-gold"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2 text-cream/80">Category</label>
                  <select 
                    name="category"
                    value={formData.category} // Or editingItem?.category
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 bg-[#251A14] border border-[#3E2D23] rounded-lg text-cream focus:outline-none focus:border-gold"
                  >
                    {categories.map((cat) => (<option key={cat.id} value={cat.id}>
                        {cat.name}
                      </option>))}
                  </select>
                </div>
              </div>

              {/* Toggles */}
              <div className="flex gap-6 pt-2">
                 <label className="flex items-center gap-2 cursor-pointer">
                    <input 
                        type="checkbox" 
                        name="isPopular"
                        checked={formData.isPopular}
                        onChange={handleInputChange}
                        className="w-4 h-4 accent-gold"
                    />
                    <span className="text-sm text-cream/80 flex items-center gap-1">
                        <Sparkles className="w-3 h-3 text-gold" /> Popular
                    </span>
                 </label>
                 <label className="flex items-center gap-2 cursor-pointer">
                    <input 
                        type="checkbox" 
                        name="isChefChoice"
                        checked={formData.isChefChoice}
                        onChange={handleInputChange}
                        className="w-4 h-4 accent-gold"
                    />
                    <span className="text-sm text-cream/80 flex items-center gap-1">
                        <Star className="w-3 h-3 text-gold" /> Chef's Choice
                    </span>
                 </label>
              </div>

              <div className="flex justify-end gap-3 pt-6 border-t border-[#3E2D23]">
                <button type="button" onClick={resetForm} className="px-4 py-2 border border-[#3E2D23] text-cream hover:bg-[#3E2D23] rounded-lg transition-colors">
                  Cancel
                </button>
                <button type="submit" className="px-4 py-2 bg-gold text-white rounded-lg hover:bg-gold/90 transition-colors">
                  {editingItem ? "Save Changes" : "Add Item"}
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>)}
    </div>);
};
export default AdminMenu;
