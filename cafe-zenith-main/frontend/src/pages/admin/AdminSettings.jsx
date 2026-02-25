import { useState } from "react";
import { motion } from "framer-motion";
import { Settings, Save, Upload, Globe, Bell, Palette } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
const AdminSettings = () => {
    const { toast } = useToast();
    const [settings, setSettings] = useState({
        restaurantName: "Artisan Café",
        tagline: "Where Coffee Becomes Art",
        email: "hello@artisan.cafe",
        phone: "(123) 456-7890",
        address: "123 Artisan Lane, Brooklyn, NY 11201",
        currency: "USD",
        timezone: "America/New_York",
        notifications: {
            newReservation: true,
            reservationReminder: true,
            lowStock: false,
        },
    });
    const saveSettings = () => {
        toast({
            title: "Settings Saved",
            description: "Your changes have been saved successfully.",
        });
    };
    return (<div className="space-y-8 max-w-4xl">
      {/* General Settings */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="admin-card">
        <h2 className="font-serif text-xl font-semibold flex items-center gap-3 mb-6 text-cream">
          <Settings className="w-5 h-5 text-gold"/>
          General Settings
        </h2>

        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium mb-2 text-cream/80">Restaurant Name</label>
              <input type="text" value={settings.restaurantName} onChange={(e) => setSettings((prev) => ({ ...prev, restaurantName: e.target.value }))} className="input-premium"/>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2 text-cream/80">Tagline</label>
              <input type="text" value={settings.tagline} onChange={(e) => setSettings((prev) => ({ ...prev, tagline: e.target.value }))} className="input-premium"/>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2 text-cream/80">Logo</label>
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 rounded-xl bg-white/5 flex items-center justify-center border border-[#3E2D23]">
                <span className="text-3xl">☕</span>
              </div>
              <button className="px-6 py-2 border border-[#3E2D23] text-cream rounded-lg hover:bg-[#3E2D23] transition-colors flex items-center gap-2">
                <Upload className="w-4 h-4"/>
                Upload Logo
              </button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Contact Information */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="admin-card">
        <h2 className="font-serif text-xl font-semibold flex items-center gap-3 mb-6 text-cream">
          <Globe className="w-5 h-5 text-gold"/>
          Contact Information
        </h2>

        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium mb-2 text-cream/80">Email</label>
              <input type="email" value={settings.email} onChange={(e) => setSettings((prev) => ({ ...prev, email: e.target.value }))} className="input-premium"/>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2 text-cream/80">Phone</label>
              <input type="tel" value={settings.phone} onChange={(e) => setSettings((prev) => ({ ...prev, phone: e.target.value }))} className="input-premium"/>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2 text-cream/80">Address</label>
            <textarea value={settings.address} onChange={(e) => setSettings((prev) => ({ ...prev, address: e.target.value }))} rows={2} className="input-premium resize-none"/>
          </div>
        </div>
      </motion.div>

      {/* Notifications */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="admin-card">
        <h2 className="font-serif text-xl font-semibold flex items-center gap-3 mb-6 text-cream">
          <Bell className="w-5 h-5 text-gold"/>
          Notifications
        </h2>

        <div className="space-y-4">
          {[
            {
                key: "newReservation",
                label: "New Reservation",
                description: "Get notified when a new reservation is made",
            },
            {
                key: "reservationReminder",
                label: "Reservation Reminders",
                description: "Send reminders to guests before their reservation",
            },
            {
                key: "lowStock",
                label: "Low Stock Alerts",
                description: "Get notified when menu items are running low",
            },
        ].map((notification) => (<div key={notification.key} className="flex items-center justify-between p-4 bg-[#3E2D23]/20 border border-[#3E2D23]/30 rounded-xl">
              <div>
                <p className="font-medium text-cream">{notification.label}</p>
                <p className="text-sm text-cream/50">
                  {notification.description}
                </p>
              </div>
              <button onClick={() => setSettings((prev) => ({
                ...prev,
                notifications: {
                    ...prev.notifications,
                    [notification.key]: !prev.notifications[notification.key],
                },
            }))} className={`w-12 h-6 rounded-full transition-colors relative ${settings.notifications[notification.key]
                ? "bg-gold"
                : "bg-[#3E2D23]"}`}>
                <motion.div animate={{
                x: settings.notifications[notification.key]
                    ? 24
                    : 2,
            }} className="absolute top-1 w-4 h-4 rounded-full bg-white shadow"/>
              </button>
            </div>))}
        </div>
      </motion.div>

      {/* Localization */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="admin-card">
        <h2 className="font-serif text-xl font-semibold flex items-center gap-3 mb-6 text-cream">
          <Palette className="w-5 h-5 text-gold"/>
          Localization
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium mb-2 text-cream/80">Currency</label>
            <select value={settings.currency} onChange={(e) => setSettings((prev) => ({ ...prev, currency: e.target.value }))} className="input-premium">
              <option value="USD">USD ($)</option>
              <option value="EUR">EUR (€)</option>
              <option value="GBP">GBP (£)</option>
              <option value="CAD">CAD ($)</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2 text-cream/80">Timezone</label>
            <select value={settings.timezone} onChange={(e) => setSettings((prev) => ({ ...prev, timezone: e.target.value }))} className="input-premium">
              <option value="America/New_York">Eastern Time (ET)</option>
              <option value="America/Chicago">Central Time (CT)</option>
              <option value="America/Denver">Mountain Time (MT)</option>
              <option value="America/Los_Angeles">Pacific Time (PT)</option>
            </select>
          </div>
        </div>
      </motion.div>

      {/* Save Button */}
      <div className="flex justify-end">
        <button onClick={saveSettings} className="px-6 py-3 bg-gold text-white font-semibold rounded-lg hover:bg-gold/90 transition-colors shadow-lg shadow-gold/20 flex items-center gap-2">
          <Save className="w-5 h-5"/>
          Save Changes
        </button>
      </div>
    </div>);
};
export default AdminSettings;

