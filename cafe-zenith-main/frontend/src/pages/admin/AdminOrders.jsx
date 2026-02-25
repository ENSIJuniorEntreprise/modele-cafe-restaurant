import { useState, useEffect } from "react";
import { DollarSign, Check, X, Clock, Users, Search, Coffee } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import api from "@/lib/api";

const AdminOrders = () => {
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("all"); // all, pending, completed, cancelled
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    try {
      // Expecting array from GET /api/orders
      const { data } = await api.get("/orders");
      setOrders(data);
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error fetching orders",
        description: error.response?.data?.message || error.message,
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      await api.put(`/orders/${id}/status`, { status });
      
      setOrders((prev) => 
        prev.map((order) => 
          order._id === id ? { ...order, status } : order
        )
      );
      
      toast({
        title: "Status Updated",
        description: `Order marked as ${status}`,
        className: "bg-[#2B1E16] text-[#F5EBDD] border border-[#C07748]/30"
      });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Update Failed",
        description: error.response?.data?.message || error.message,
      });
    }
  };

  const filteredOrders = orders.filter((order) => {
    // Filter by search
    const isSearchMatch = 
      (order.customerName && order.customerName.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (order.tableNumber && order.tableNumber.toString().includes(searchQuery));

    // Filter by status
    const isStatusMatch = filterStatus === 'all' || order.status === filterStatus;

    return isSearchMatch && isStatusMatch;
  });

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-serif font-bold text-cream">Table Orders</h2>
          <p className="text-cream/70 mt-2">Manage live kitchen orders</p>
        </div>
        
        <div className="flex bg-espresso rounded-lg p-1 border border-cream/10">
            {['all', 'pending', 'completed', 'cancelled'].map(status => (
                <button
                    key={status}
                    onClick={() => setFilterStatus(status)}
                    className={`px-4 py-2 rounded-md text-sm capitalize transition-all ${
                        filterStatus === status 
                        ? 'bg-[#3E2D23] text-gold shadow-sm' 
                        : 'text-cream/60 hover:text-cream'
                    }`}
                >
                    {status}
                </button>
            ))}
        </div>
      </div>

      {/* Search Bar */}
      <div className="flex gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-cream/30 w-5 h-5" />
          <input
            type="text"
            placeholder="Search by table # or customer..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-espresso border border-[#3E2D23] rounded-xl pl-10 pr-4 py-3 text-cream placeholder:text-cream/30 focus:outline-none focus:border-gold/50"
          />
        </div>
      </div>

      {/* Orders Grid */}
      {loading ? (
        <div className="text-center py-20 text-cream/50">Loading orders...</div>
      ) : (
        <div className="grid grid-cols-1 gap-6">
          {filteredOrders.length === 0 ? (
            <div className="text-center py-20 bg-espresso/50 rounded-xl border border-dashed border-[#3E2D23] text-cream/50">
                No orders found matching your criteria.
            </div>
          ) : (
            filteredOrders.map((order) => (
              <div 
                key={order._id} 
                className={`bg-espresso border rounded-xl overflow-hidden transition-all hover:border-gold/30 ${
                    order.status === 'pending' ? 'border-amber-500/30' : 
                    order.status === 'completed' ? 'border-emerald-500/30' : 'border-[#3E2D23]'
                }`}
              >
                <div className="p-6">
                    <div className="flex justify-between items-start mb-6">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center text-gold font-bold text-lg border border-gold/20">
                                {order.tableNumber}
                            </div>
                            <div>
                                <h3 className="font-bold text-cream text-lg">{order.customerName}</h3>
                                <div className="flex items-center gap-4 text-sm text-cream/60 mt-1">
                                    <span className="flex items-center gap-1">
                                        <Users className="w-3 h-3" /> {order.guestsCount} guests
                                    </span>
                                    <span className="flex items-center gap-1">
                                        <Clock className="w-3 h-3" /> {new Date(order.createdAt).toLocaleTimeString()}
                                    </span>
                                </div>
                            </div>
                        </div>
                        <div className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border ${
                             order.status === 'pending' ? 'bg-amber-900/20 text-amber-400 border-amber-900/50' : 
                             order.status === 'completed' ? 'bg-emerald-900/20 text-emerald-400 border-emerald-900/50' :
                             'bg-red-900/20 text-red-400 border-red-900/50'
                        }`}>
                            {order.status}
                        </div>
                    </div>

                    <div className="bg-[#1A1208]/30 rounded-lg p-4 mb-6">
                        <h4 className="text-xs uppercase tracking-widest text-cream/40 mb-3 font-semibold">Order Items</h4>
                        <div className="space-y-2">
                            {order.items.map((item, idx) => (
                                <div key={idx} className="flex justify-between items-center text-sm">
                                    <div className="flex items-center gap-3">
                                        <span className="w-6 h-6 rounded bg-[#3E2D23] flex items-center justify-center text-xs text-brand-gold font-bold">
                                            {item.quantity}x
                                        </span>
                                        <span className="text-cream/90">{item.name}</span>
                                    </div>
                                    <span className="text-cream/60 font-mono">${(item.price * item.quantity).toFixed(2)}</span>
                                </div>
                            ))}
                        </div>
                        <div className="border-t border-cream/5 mt-4 pt-3 flex justify-between items-center">
                            <span className="text-cream/60 text-sm">Total</span>
                            <span className="text-xl font-bold text-gold">${order.totalPrice.toFixed(2)}</span>
                        </div>
                    </div>

                    <div className="flex justify-end gap-3">
                        {order.status !== 'completed' && order.status !== 'cancelled' && (
                            <>
                                <button
                                    onClick={() => updateStatus(order._id, 'cancelled')}
                                    className="px-4 py-2 text-sm font-medium text-red-400 hover:bg-red-950/30 rounded-lg transition-colors border border-transparent hover:border-red-900/30"
                                >
                                    Cancel Order
                                </button>
                                <button
                                    onClick={() => updateStatus(order._id, 'completed')}
                                    className="px-6 py-2 text-sm font-bold bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg transition-colors shadow-lg shadow-emerald-900/20 flex items-center gap-2"
                                >
                                    <Check className="w-4 h-4" />
                                    Mark Completed
                                </button>
                            </>
                        )}
                        {order.status === 'completed' && (
                             <span className="text-emerald-500 flex items-center gap-2 text-sm font-medium px-4 py-2">
                                <Check className="w-4 h-4" /> Completed
                             </span>
                        )}
                    </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default AdminOrders;
