import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { format, addDays, startOfToday } from "date-fns";
import { CalendarDays, Check, X, Clock, Users, ChevronLeft, ChevronRight, Filter, Search, Phone, Mail, } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import api from "@/lib/api";

const AdminReservations = () => {
  const { toast } = useToast();
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchReservations = async () => {
    try {
      const { data } = await api.get("/reservations");
      // The backend returns { success: true, data: [...] }
      setReservations(data.data);
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error fetching reservations",
        description: error.response?.data?.message || error.message,
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReservations();
  }, [toast]);

  const updateStatus = async (id, status) => {
    try {
      await api.put(`/reservations/${id}`, { status });
      
      setReservations((prev) => 
        prev.map((res) => 
          res._id === id ? { ...res, status } : res
        )
      );
      
      toast({
        title: "Status Updated",
        description: `Reservation marked as ${status}`,
        variant: status === 'confirmed' ? 'default' : 'destructive'
      });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Update Failed",
        description: error.response?.data?.message || error.message,
      });
    }
  };

  const filteredReservations = reservations.filter((res) => {
    // Filter by date match (ignoring time)
    const resDate = new Date(res.date).toISOString().split('T')[0];
    const selDate = selectedDate.toISOString().split('T')[0];
    const isDateMatch = resDate === selDate;

    // Filter by search
    const isSearchMatch = 
      (res.name && res.name.toLowerCase().includes(searchQuery.toLowerCase())) || 
      (res.email && res.email.toLowerCase().includes(searchQuery.toLowerCase()));
      
    // Filter by status
    const isStatusMatch = filterStatus === 'all' || res.status === filterStatus;

    return isDateMatch && isSearchMatch && isStatusMatch;
  });

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-serif font-bold text-cream">Reservations</h2>
          <p className="text-cream/70 mt-2">Manage bookings and tables</p>
        </div>
        
        <div className="flex items-center gap-3">
            <button 
                onClick={() => setSelectedDate(new Date())}
                className="px-4 py-2 bg-gold/10 text-gold rounded-lg hover:bg-gold/20 transition-colors border border-gold/20"
            >
                Today
            </button>
            <div className="flex items-center gap-2 bg-espresso border border-[#3E2D23] rounded-lg p-1 text-cream">
                <button
                onClick={() => setSelectedDate(addDays(selectedDate, -1))}
                className="p-2 hover:bg-[#3E2D23] rounded-md transition-colors"
                >
                <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="min-w-[120px] text-center font-medium">
                {format(selectedDate, "EEE, MMM d")}
                </span>
                <button
                onClick={() => setSelectedDate(addDays(selectedDate, 1))}
                className="p-2 hover:bg-[#3E2D23] rounded-md transition-colors"
                >
                <ChevronRight className="w-4 h-4" />
                </button>
            </div>
        </div>
      </div>

      <div className="grid gap-6">
        {/* Filters */}
        <div className="flex gap-4 p-4 bg-espresso border border-[#3E2D23] rounded-xl shadow-sm">
             <div className="relative flex-1">
                 <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-cream/50" />
                 <input 
                    type="text" 
                    placeholder="Search by name or email..." 
                    className="w-full pl-10 pr-4 py-2 bg-[#251A14] border border-[#3E2D23] rounded-lg text-cream placeholder:text-cream/30 focus:outline-none focus:border-gold"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                 />
             </div>
             <select 
                className="bg-[#251A14] border border-[#3E2D23] rounded-lg px-4 text-cream focus:outline-none focus:border-gold"
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
             >
                 <option value="all">All Status</option>
                 <option value="pending">Pending</option>
                 <option value="confirmed">Confirmed</option>
                 <option value="cancelled">Cancelled</option>
             </select>
        </div>

        {/* List View */}
        <div className="space-y-4">
             {loading ? (
                 <div className="text-center py-10 text-cream/50">Loading reservations...</div>
             ) : filteredReservations.length === 0 ? (
                 <div className="text-center py-10 text-cream/50">No reservations found for this date.</div>
             ) : (
                 filteredReservations.map((res) => (
                    <motion.div
                        key={res._id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="bg-espresso border border-[#3E2D23] rounded-xl p-6 flex flex-col md:flex-row items-start md:items-center gap-6 group hover:border-gold/30 transition-colors shadow-sm"
                    >
                        <div className="flex-1 space-y-2">
                             <div className="flex items-center justify-between md:justify-start gap-4">
                                 <h3 className="font-semibold text-lg text-cream">{res.name}</h3>
                                 <span className={`px-2 py-1 rounded-full text-xs capitalize border ${
                                     res.status === 'confirmed' ? 'bg-emerald-900/20 text-emerald-400 border-emerald-900/40' :
                                     res.status === 'pending' ? 'bg-amber-900/20 text-amber-400 border-amber-900/40' : 'bg-red-900/20 text-red-400 border-red-900/40'
                                 }`}>
                                     {res.status}
                                 </span>
                             </div>
                             <div className="flex flex-wrap gap-4 text-sm text-cream/60">
                                 <div className="flex items-center gap-2">
                                     <Users className="w-4 h-4" />
                                     {res.guests} Guests
                                 </div>
                                 <div className="flex items-center gap-2">
                                     <Clock className="w-4 h-4" />
                                     {res.time}
                                 </div>
                                 <div className="flex items-center gap-2">
                                    <Mail className="w-4 h-4" />
                                    {res.email}
                                 </div>
                                 <div className="flex items-center gap-2">
                                    <Phone className="w-4 h-4" />
                                    {res.phone}
                                 </div>
                             </div>
                        </div>

                        <div className="flex items-center gap-2 w-full md:w-auto">
                            {res.status === 'pending' && (
                                <>
                                    <button 
                                        onClick={() => updateStatus(res._id, 'confirmed')}
                                        className="flex-1 md:flex-none px-4 py-2 bg-emerald-900/20 text-emerald-400 hover:bg-emerald-900/40 border border-emerald-900/30 rounded-lg transition-colors"
                                    >
                                        <Check className="w-4 h-4" />
                                    </button>
                                    <button 
                                        onClick={() => updateStatus(res._id, 'cancelled')}
                                        className="flex-1 md:flex-none px-4 py-2 bg-red-900/20 text-red-400 hover:bg-red-900/40 border border-red-900/30 rounded-lg transition-colors"
                                    >
                                        <X className="w-4 h-4" />
                                    </button>
                                </>
                            )}
                            {res.status !== 'pending' && (
                                <span className="text-sm text-cream/40 italic">Processed</span>
                            )}
                        </div>
                    </motion.div>
                 ))
             )}
        </div>
      </div>
    </div>
  );
};

export default AdminReservations;
