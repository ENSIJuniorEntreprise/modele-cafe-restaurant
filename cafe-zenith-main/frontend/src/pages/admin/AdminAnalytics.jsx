import { motion } from "framer-motion";
import { TrendingUp, Users, Eye, Clock, CalendarDays, UtensilsCrossed } from "lucide-react";
const weeklyData = [
    { day: "Mon", reservations: 45, guests: 142, menuViews: 892 },
    { day: "Tue", reservations: 38, guests: 118, menuViews: 756 },
    { day: "Wed", reservations: 52, guests: 168, menuViews: 923 },
    { day: "Thu", reservations: 61, guests: 195, menuViews: 1045 },
    { day: "Fri", reservations: 78, guests: 248, menuViews: 1324 },
    { day: "Sat", reservations: 89, guests: 312, menuViews: 1567 },
    { day: "Sun", reservations: 72, guests: 228, menuViews: 1289 },
];
const peakHours = [
    { hour: "8 AM", percentage: 30 },
    { hour: "9 AM", percentage: 45 },
    { hour: "10 AM", percentage: 55 },
    { hour: "11 AM", percentage: 70 },
    { hour: "12 PM", percentage: 95 },
    { hour: "1 PM", percentage: 100 },
    { hour: "2 PM", percentage: 75 },
    { hour: "3 PM", percentage: 45 },
    { hour: "4 PM", percentage: 35 },
    { hour: "5 PM", percentage: 40 },
    { hour: "6 PM", percentage: 65 },
    { hour: "7 PM", percentage: 90 },
    { hour: "8 PM", percentage: 85 },
    { hour: "9 PM", percentage: 60 },
];
const topItems = [
    { name: "Artisan Latte", views: 2345, orders: 456 },
    { name: "Avocado Toast", views: 1987, orders: 312 },
    { name: "Eggs Benedict", views: 1654, orders: 278 },
    { name: "Cold Brew", views: 1432, orders: 234 },
    { name: "Chocolate Cake", views: 1298, orders: 189 },
];
const AdminAnalytics = () => {
    const totalReservations = weeklyData.reduce((acc, day) => acc + day.reservations, 0);
    const totalGuests = weeklyData.reduce((acc, day) => acc + day.guests, 0);
    const totalMenuViews = weeklyData.reduce((acc, day) => acc + day.menuViews, 0);
    return (<div className="space-y-8">
      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
            {
                label: "Weekly Reservations",
                value: totalReservations,
                change: "+12%",
                icon: CalendarDays,
            },
            {
                label: "Total Guests",
                value: totalGuests,
                change: "+8%",
                icon: Users,
            },
            {
                label: "Menu Views",
                value: totalMenuViews.toLocaleString(),
                change: "+23%",
                icon: Eye,
            },
        ].map((stat, index) => (<motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }} className="p-6 rounded-xl bg-[#251A14] border border-[#3E2D23] relative z-10 hover:border-gold/30 transition-colors">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-[#3E2D23]/50 flex items-center justify-center border border-[#3E2D23]">
                <stat.icon className="w-6 h-6 text-gold"/>
              </div>
              <span className="inline-flex items-center gap-1 text-sm font-medium text-emerald-400">
                <TrendingUp className="w-4 h-4"/>
                {stat.change}
              </span>
            </div>
            <h3 className="text-3xl font-bold mb-1 text-cream">{stat.value}</h3>
            <p className="text-sm text-cream/60">{stat.label}</p>
          </motion.div>))}
      </div>

      {/* Weekly Chart */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="admin-card">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-serif text-xl font-semibold flex items-center gap-3 text-cream">
            <TrendingUp className="w-5 h-5 text-gold"/>
            Weekly Performance
          </h2>
          <select className="bg-[#251A14] border border-[#3E2D23] text-cream rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-gold/50">
            <option>This Week</option>
            <option>Last Week</option>
            <option>Last Month</option>
          </select>
        </div>

        <div className="flex items-end justify-between gap-4 h-64 pt-4">
          {weeklyData.map((day, index) => {
            const maxReservations = Math.max(...weeklyData.map((d) => d.reservations));
            const height = (day.reservations / maxReservations) * 100;
            return (<div key={day.day} className="flex-1 flex flex-col items-center gap-2 group">
                <div className="relative w-full h-full flex items-end">
                    <motion.div initial={{ height: 0 }} animate={{ height: `${height}%` }} transition={{ delay: 0.4 + index * 0.1, duration: 0.5 }} className="w-full rounded-t-lg bg-gold/80 group-hover:bg-gold transition-colors cursor-pointer relative">
                    {/* Tooltip */}
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-20">
                        <div className="bg-[#251A14] border border-[#3E2D23] rounded-lg p-3 shadow-xl text-sm whitespace-nowrap">
                        <p className="font-semibold text-cream">{day.reservations} reservations</p>
                        <p className="text-cream/60">{day.guests} guests</p>
                        </div>
                    </div>
                    </motion.div>
                </div>
                <span className="text-xs text-cream/50 font-medium">{day.day}</span>
              </div>);
        })}
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Peak Hours */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="admin-card">
          <h2 className="font-serif text-xl font-semibold flex items-center gap-3 mb-6 text-cream">
            <Clock className="w-5 h-5 text-gold"/>
            Peak Hours
          </h2>

          <div className="space-y-3">
            {peakHours.map((hour, index) => (<div key={hour.hour} className="flex items-center gap-4">
                <span className="w-12 text-sm text-cream/60">{hour.hour}</span>
                <div className="flex-1 h-2 bg-[#251A14] rounded-full overflow-hidden border border-[#3E2D23]">
                  <motion.div initial={{ width: 0 }} animate={{ width: `${hour.percentage}%` }} transition={{ delay: 0.6 + index * 0.05, duration: 0.5 }} className={`h-full rounded-full ${hour.percentage >= 90
                ? "bg-red-400"
                : hour.percentage >= 70
                    ? "bg-gold"
                    : "bg-gold/50"}`}/>
                </div>
                <span className="w-12 text-sm font-medium text-right text-cream">
                  {hour.percentage}%
                </span>
              </div>))}
          </div>
        </motion.div>

        {/* Top Menu Items */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="admin-card">
          <h2 className="font-serif text-xl font-semibold flex items-center gap-3 mb-6 text-cream">
            <UtensilsCrossed className="w-5 h-5 text-gold"/>
            Top Menu Items
          </h2>

          <div className="space-y-4">
            {topItems.map((item, index) => (<motion.div key={item.name} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.7 + index * 0.1 }} className="flex items-center justify-between p-4 bg-[#251A14] rounded-xl border border-[#3E2D23] hover:border-gold/30 transition-colors">
                <div className="flex items-center gap-4">
                  <span className="w-8 h-8 rounded-full bg-[#3E2D23] flex items-center justify-center text-sm font-bold text-gold border border-gold/20">
                    {index + 1}
                  </span>
                  <div>
                    <p className="font-medium text-cream">{item.name}</p>
                    <p className="text-sm text-cream/60">
                      {item.views.toLocaleString()} views
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gold">{item.orders}</p>
                  <p className="text-xs text-cream/40">orders</p>
                </div>
              </motion.div>))}
          </div>
        </motion.div>
      </div>
    </div>);
};
export default AdminAnalytics;
