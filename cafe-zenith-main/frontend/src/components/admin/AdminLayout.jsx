import { useState, useEffect } from "react";
import { Outlet, Link, useLocation, useNavigate } from "react-router-dom";
import { 
  LayoutDashboard, 
  UtensilsCrossed, 
  CalendarDays, 
  QrCode, 
  Clock, 
  BarChart3, 
  Settings, 
  LogOut, 
  Menu, 
  X,
  User,
  Bell,
  ShoppingBag
} from "lucide-react";

// Redesign: Clear, Professional sidebar with no background image distraction
const sidebarLinks = [
    { icon: LayoutDashboard, label: "Dashboard", path: "/admin" },
    { icon: UtensilsCrossed, label: "Menu Management", path: "/admin/menu" },
    { icon: CalendarDays, label: "Reservations", path: "/admin/reservations" },
    { icon: ShoppingBag, label: "Table Orders", path: "/admin/orders" },
    { icon: QrCode, label: "QR Codes", path: "/admin/qr-codes" },
    { icon: Clock, label: "Opening Hours", path: "/admin/hours" },
    { icon: BarChart3, label: "Analytics", path: "/admin/analytics" },
    { icon: Settings, label: "Settings", path: "/admin/settings" },
];

export const AdminLayout = () => {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();
    // Removed useBackground to keep the admin interface clean and professional
    
    // Public admin dashboard: no client-side auth redirect

    const handleLogout = () => {
        localStorage.removeItem("userInfo");
        navigate("/login");
    };

    return (
        <div className="min-h-screen bg-primary text-cream flex font-sans">
            {/* Mobile Sidebar Overlay */}
            {sidebarOpen && (
                <div 
                    className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            {/* Sidebar */}
            <aside 
                className={`
                    fixed lg:static inset-y-0 left-0 z-50 w-64 bg-espresso border-r border-[#3E2D23]
                    transform transition-transform duration-200 ease-in-out
                    ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
                    flex flex-col
                `}
            >
                {/* Logo Area */}
                <div className="h-16 flex items-center px-6 border-b border-[#3E2D23] bg-espresso">
                    <span className="text-xl font-bold tracking-wider text-gold font-serif">
                        ZENITH<span className="text-cream font-light font-sans">ADMIN</span>
                    </span>
                    <button 
                        onClick={() => setSidebarOpen(false)}
                        className="ml-auto lg:hidden text-cream/50 hover:text-cream"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Navigation Links */}
                <nav className="flex-1 overflow-y-auto py-6 px-3 space-y-1">
                    {sidebarLinks.map((link) => {
                        const isActive = location.pathname === link.path;
                        return (
                            <Link 
                                key={link.path}
                                to={link.path}
                                onClick={() => setSidebarOpen(false)}
                                className={`
                                    flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-medium transition-all duration-200
                                    ${isActive 
                                        ? "bg-gold text-white font-semibold shadow-lg shadow-black/20" 
                                        : "text-cream/70 hover:text-cream hover:bg-[#3E2D23]"
                                    }
                                `}
                            >
                                <link.icon className={`w-5 h-5 ${isActive ? "text-white" : "text-cream/50"}`} />
                                {link.label}
                            </Link>
                        );
                    })}
                </nav>

                {/* User Profile / Logout */}
                <div className="p-4 border-t border-[#3E2D23] bg-espresso">
                    <button 
                         onClick={handleLogout}
                         className="flex items-center gap-3 w-full px-3 py-3 text-sm font-medium text-red-300 hover:bg-red-400/10 rounded-lg transition-colors"
                    >
                        <LogOut className="w-5 h-5" />
                        Sign Out
                    </button>
                </div>
            </aside>

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col min-w-0 bg-[#251A14]">
                {/* Top Header */}
                <header className="h-16 bg-espresso border-b border-[#3E2D23] flex items-center justify-between px-6 sticky top-0 z-30 shadow-md">
                    <div className="flex items-center gap-4">
                        <button 
                            onClick={() => setSidebarOpen(true)}
                            className="lg:hidden p-2 -ml-2 text-cream/70 hover:text-cream"
                        >
                            <Menu className="w-6 h-6" />
                        </button>
                        <h1 className="text-lg font-semibold text-cream font-serif">
                            {sidebarLinks.find(l => l.path === location.pathname)?.label || "Dashboard"}
                        </h1>
                    </div>

                    <div className="flex items-center gap-4">
                        <button className="p-2 text-cream/70 hover:text-cream hover:bg-[#3E2D23] rounded-full relative">
                            <Bell className="w-5 h-5" />
                            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
                        </button>
                        <div className="h-8 w-8 rounded-full bg-gold flex items-center justify-center text-white font-bold text-sm shadow-md">
                            A
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <main className="flex-1 overflow-auto p-6 md:p-8">
                    <div className="max-w-7xl mx-auto">
                        <Outlet />
                    </div>
                </main>
            </div>
        </div>
    );
};
