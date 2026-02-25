import { useEffect, useState } from "react";
import { 
  Users, 
  DollarSign, 
  Calendar, 
  Coffee, 
  ArrowRight, 
  TrendingUp, 
  AlertCircle,
  Plus
} from "lucide-react";
import { Link } from "react-router-dom";
import api from "@/lib/api";

const AdminOverview = () => {
    const [stats, setStats] = useState({
        totalReservations: 0,
        pendingReservations: 0,
        todayReservations: 0,
        totalMenuItems: 0,
        unreadMessages: 0,
        totalOrders: 0,
        recentReservations: []
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const { data } = await api.get('/dashboard/stats');
                setStats(data.data);
            } catch (error) {
                console.error("Failed to load dashboard stats", error);
            } finally {
                setLoading(false);
            }
        };
        fetchDashboardData();
    }, []);

    const WidgetCard = ({ title, value, icon: Icon, color, subtext, link }) => (
        <div className="bg-espresso border border-[#3E2D23] rounded-xl p-6 flex flex-col justify-between h-full hover:border-[#C07748]/50 transition-colors shadow-sm">
            <div className="flex justify-between items-start mb-4">
                <div className={`p-3 rounded-lg bg-opacity-10 ${color.bg}`}>
                    <Icon className={`w-6 h-6 ${color.text}`} />
                </div>
                {link && (
                    <Link to={link} className="text-cream/50 hover:text-gold transition-colors">
                        <ArrowRight className="w-5 h-5" />
                    </Link>
                )}
            </div>
            <div>
                <h3 className="text-3xl font-bold text-cream mb-1">{value}</h3>
                <p className="text-cream/70 text-sm font-medium">{title}</p>
                {subtext && <p className="text-xs text-cream/50 mt-2">{subtext}</p>}
            </div>
        </div>
    );

    if (loading) return <div className="p-10 text-center text-cream/70">Loading dashboard...</div>;

    return (
        <div className="space-y-8">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-cream font-serif">Overview</h2>
                    <p className="text-cream/60">Welcome back! Here's what's happening today.</p>
                </div>
                <div className="flex gap-3">
                    <Link to="/admin/reservations" className="px-4 py-2 bg-espresso border border-[#3E2D23] hover:bg-[#3E2D23] text-cream rounded-lg text-sm font-medium transition-colors flex items-center gap-2">
                        View Calendar
                    </Link>
                    <Link to="/admin/menu" className="px-4 py-2 bg-gold hover:bg-[#A66236] text-white rounded-lg text-sm font-bold transition-colors flex items-center gap-2 shadow-lg shadow-black/20">
                        <Plus className="w-4 h-4" />
                        Add Menu Item
                    </Link>
                </div>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <WidgetCard 
                    title="Reservations Today" 
                    value={stats.todayReservations}
                    icon={Calendar} 
                    color={{ bg: "bg-blue-500", text: "text-blue-500" }}
                    subtext={`${stats.pendingReservations} pending confirmation`}
                    link="/admin/reservations"
                />
                <WidgetCard 
                    title="Total Menu Items" 
                    value={stats.totalMenuItems}
                    icon={Coffee} 
                    color={{ bg: "bg-emerald-500", text: "text-emerald-500" }}
                    subtext="Active across all categories"
                    link="/admin/menu"
                />
                <WidgetCard 
                    title="New Messages" 
                    value={stats.unreadMessages}
                    icon={AlertCircle} 
                    color={{ bg: "bg-purple-500", text: "text-purple-500" }}
                    subtext="Unread inquiries from contact form"
                    link="/admin/messages" 
                />
                 <WidgetCard 
                    title="Total Orders" 
                    value={stats.totalOrders}
                    icon={DollarSign} 
                    color={{ bg: "bg-amber-500", text: "text-amber-500" }}
                    subtext="Total orders received"
                    link="/admin/orders"
                />
            </div>

            {/* Main Content Split */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                
                {/* Recent Reservations Table */}
                <div className="lg:col-span-2 bg-espresso border border-[#3E2D23] rounded-xl overflow-hidden shadow-md">
                    <div className="p-6 border-b border-[#3E2D23] flex justify-between items-center">
                        <h3 className="font-bold text-cream font-serif">Recent Reservations</h3>
                        <Link to="/admin/reservations" className="text-sm text-gold hover:text-cream transition-colors font-medium">View All</Link>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-[#1A1208]/50 text-cream/60">
                                <tr>
                                    <th className="px-6 py-3 font-medium">Guest</th>
                                    <th className="px-6 py-3 font-medium">Date & Time</th>
                                    <th className="px-6 py-3 font-medium">Guests</th>
                                    <th className="px-6 py-3 font-medium">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#3E2D23]">
                                {stats.recentReservations && stats.recentReservations.length > 0 ? (
                                    stats.recentReservations.map((res) => (
                                        <tr key={res._id} className="hover:bg-[#3E2D23]/30 transition-colors">
                                            <td className="px-6 py-4 font-medium text-cream">{res.name}</td>
                                            <td className="px-6 py-4 text-cream/80">
                                                {new Date(res.date).toLocaleDateString()} <span className="text-cream/40 text-xs">at</span> {res.time}
                                            </td>
                                            <td className="px-6 py-4 text-cream/80">{res.guests} people</td>
                                            <td className="px-6 py-4">
                                                <span className={`px-2 py-1 rounded-full text-xs font-semibold border
                                                    ${res.status === 'confirmed' ? 'bg-emerald-900/30 text-emerald-400 border-emerald-900/50' : 
                                                      res.status === 'pending' ? 'bg-amber-900/30 text-amber-400 border-amber-900/50' : 'bg-red-900/30 text-red-400 border-red-900/50'
                                                    }
                                                `}>
                                                    {res.status.charAt(0).toUpperCase() + res.status.slice(1)}
                                                </span>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="4" className="px-6 py-8 text-center text-neutral-500">
                                            No recent reservations found.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Quick Actions / System Status */}
                <div className="space-y-6">
                    <div className="bg-espresso border border-[#3E2D23] rounded-xl p-6 shadow-md">
                        <h3 className="font-bold text-cream mb-4 font-serif">Quick Actions</h3>
                        <div className="space-y-3">
                            <Link to="/admin/menu" className="block w-full text-left p-3 rounded-lg bg-[#251A14] border border-[#3E2D23] hover:border-[#C07748] transition-colors flex items-center gap-3 group">
                                <div className="p-2 bg-emerald-900/20 rounded-md text-emerald-400 group-hover:bg-emerald-500 group-hover:text-white transition-colors">
                                    <Coffee className="w-4 h-4" />
                                </div>
                                <span className="text-sm font-medium text-cream group-hover:text-white">Update Menu</span>
                            </Link>
                            <Link to="/admin/hours" className="block w-full text-left p-3 rounded-lg bg-[#251A14] border border-[#3E2D23] hover:border-[#C07748] transition-colors flex items-center gap-3 group">
                                <div className="p-2 bg-blue-900/20 rounded-md text-blue-400 group-hover:bg-blue-500 group-hover:text-white transition-colors">
                                    <Calendar className="w-4 h-4" />
                                </div>
                                <span className="text-sm font-medium text-cream group-hover:text-white">Change Hours</span>
                            </Link>
                            <Link to="/admin/qr-codes" className="block w-full text-left p-3 rounded-lg bg-[#251A14] border border-[#3E2D23] hover:border-[#C07748] transition-colors flex items-center gap-3 group">
                                <div className="p-2 bg-amber-900/20 rounded-md text-amber-400 group-hover:bg-amber-500 group-hover:text-white transition-colors">
                                    <DollarSign className="w-4 h-4" />
                                </div>
                                <span className="text-sm font-medium text-cream group-hover:text-white">Generate QR</span>
                            </Link>
                        </div>
                    </div>

                    <div className="bg-gradient-to-br from-gold/10 to-espresso border border-gold/20 rounded-xl p-6 shadow-md">
                        <h3 className="font-bold text-gold mb-2 font-serif">Pro Tip</h3>
                        <p className="text-sm text-cream/70">
                            Check "Pending" reservations daily to ensure guests get their confirmation emails on time.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminOverview;
