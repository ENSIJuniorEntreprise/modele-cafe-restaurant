import { useState } from "react";
import { motion } from "framer-motion";
import { Clock, Save, Plus, Trash2, Calendar, AlertCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
const defaultSchedule = [
    { day: "Monday", isOpen: true, openTime: "07:00", closeTime: "22:00" },
    { day: "Tuesday", isOpen: true, openTime: "07:00", closeTime: "22:00" },
    { day: "Wednesday", isOpen: true, openTime: "07:00", closeTime: "22:00" },
    { day: "Thursday", isOpen: true, openTime: "07:00", closeTime: "22:00" },
    { day: "Friday", isOpen: true, openTime: "07:00", closeTime: "22:00" },
    { day: "Saturday", isOpen: true, openTime: "08:00", closeTime: "23:00" },
    { day: "Sunday", isOpen: true, openTime: "08:00", closeTime: "21:00" },
];
const defaultSpecialDays = [
    {
        id: "1",
        name: "Valentine's Day",
        date: "2025-02-14",
        isOpen: true,
        openTime: "17:00",
        closeTime: "23:00",
    },
    {
        id: "2",
        name: "Christmas Day",
        date: "2025-12-25",
        isOpen: false,
    },
];
const AdminHours = () => {
    const { toast } = useToast();
    const [schedule, setSchedule] = useState(defaultSchedule);
    const [specialDays, setSpecialDays] = useState(defaultSpecialDays);
    const [showAddSpecial, setShowAddSpecial] = useState(false);
    const [newSpecialDay, setNewSpecialDay] = useState({
        isOpen: true,
        openTime: "09:00",
        closeTime: "21:00",
    });
    const updateSchedule = (index, updates) => {
        setSchedule((prev) => prev.map((day, i) => (i === index ? { ...day, ...updates } : day)));
    };
    const addSpecialDay = () => {
        if (!newSpecialDay.name || !newSpecialDay.date) {
            toast({
                title: "Missing Information",
                description: "Please fill in all required fields.",
                variant: "destructive",
            });
            return;
        }
        setSpecialDays((prev) => [
            ...prev,
            {
                id: Date.now().toString(),
                name: newSpecialDay.name,
                date: newSpecialDay.date,
                isOpen: newSpecialDay.isOpen,
                openTime: newSpecialDay.openTime,
                closeTime: newSpecialDay.closeTime,
            },
        ]);
        setNewSpecialDay({
            isOpen: true,
            openTime: "09:00",
            closeTime: "21:00",
        });
        setShowAddSpecial(false);
        toast({
            title: "Special Day Added",
            description: `${newSpecialDay.name} has been added to your calendar.`,
        });
    };
    const removeSpecialDay = (id) => {
        setSpecialDays((prev) => prev.filter((day) => day.id !== id));
        toast({
            title: "Special Day Removed",
            description: "The special day has been removed.",
        });
    };
    const saveChanges = () => {
        toast({
            title: "Changes Saved",
            description: "Your opening hours have been updated.",
        });
    };
    return (<div className="space-y-8">
      {/* Weekly Schedule */}
      <div className="admin-card">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-serif text-xl font-semibold flex items-center gap-3 text-cream">
            <Clock className="w-5 h-5 text-gold"/>
            Weekly Schedule
          </h2>
        </div>

        <div className="space-y-4">
          {schedule.map((day, index) => (<motion.div key={day.day} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.05 }} className={`flex items-center gap-4 p-4 rounded-xl transition-colors border border-transparent hover:border-[#3E2D23] ${day.isOpen ? "bg-[#3E2D23]/30" : "bg-[#251A14]"}`}>
              {/* Day Name */}
              <div className="w-32">
                <span className="font-medium text-cream">{day.day}</span>
              </div>

              {/* Toggle */}
              <button onClick={() => updateSchedule(index, { isOpen: !day.isOpen })} className={`px-4 py-2 rounded-full text-sm font-medium transition-colors border ${day.isOpen
                ? "bg-emerald-900/20 text-emerald-400 border-emerald-900/30"
                : "bg-red-900/20 text-red-400 border-red-900/30"}`}>
                {day.isOpen ? "Open" : "Closed"}
              </button>

              {/* Time Inputs */}
              {day.isOpen && (<div className="flex items-center gap-2 flex-1">
                  <input type="time" value={day.openTime} onChange={(e) => updateSchedule(index, { openTime: e.target.value })} className="input-premium text-sm py-2"/>
                  <span className="text-cream/30">to</span>
                  <input type="time" value={day.closeTime} onChange={(e) => updateSchedule(index, { closeTime: e.target.value })} className="input-premium text-sm py-2"/>
                </div>)}
            </motion.div>))}
        </div>
      </div>

      {/* Special Days */}
      <div className="admin-card">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-serif text-xl font-semibold flex items-center gap-3 text-cream">
            <Calendar className="w-5 h-5 text-gold"/>
            Special Days & Holidays
          </h2>
          <button onClick={() => setShowAddSpecial(true)} className="px-4 py-2 border border-[#3E2D23] text-cream hover:bg-[#3E2D23] rounded-lg transition-colors flex items-center gap-2 text-sm">
            <Plus className="w-4 h-4"/>
            Add Special Day
          </button>
        </div>

        {specialDays.length === 0 ? (<div className="text-center py-8 text-cream/50">
            <AlertCircle className="w-8 h-8 mx-auto mb-2 opacity-50"/>
            <p>No special days configured</p>
          </div>) : (<div className="space-y-3">
            {specialDays.map((day) => (<motion.div key={day.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between p-4 bg-[#3E2D23]/30 rounded-xl border border-[#3E2D23]/50">
                <div className="flex items-center gap-4">
                  <div>
                    <p className="font-medium text-cream">{day.name}</p>
                    <p className="text-sm text-cream/50">
                      {new Date(day.date).toLocaleDateString("en-US", {
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                })}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium border ${day.isOpen
                    ? "bg-emerald-900/20 text-emerald-400 border-emerald-900/30"
                    : "bg-red-900/20 text-red-400 border-red-900/30"}`}>
                    {day.isOpen ? `${day.openTime} - ${day.closeTime}` : "Closed"}
                  </span>
                  <button onClick={() => removeSpecialDay(day.id)} className="p-2 rounded-lg bg-red-900/10 text-red-400 hover:bg-red-900/20 transition-colors">
                    <Trash2 className="w-4 h-4"/>
                  </button>
                </div>
              </motion.div>))}
          </div>)}
      </div>

      {/* Save Button */}
      <div className="flex justify-end">
        <button onClick={saveChanges} className="px-6 py-3 bg-gold text-white font-semibold rounded-lg hover:bg-gold/90 transition-colors flex items-center gap-2 shadow-md">
          <Save className="w-5 h-5"/>
          Save Changes
        </button>
      </div>

      {/* Add Special Day Modal */}
      {showAddSpecial && (<motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setShowAddSpecial(false)}>
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} onClick={(e) => e.stopPropagation()} className="bg-espresso border border-[#3E2D23] rounded-xl p-8 w-full max-w-md shadow-2xl">
            <h2 className="font-serif text-xl font-semibold mb-6 text-cream">Add Special Day</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2 text-cream/80">Name</label>
                <input type="text" value={newSpecialDay.name || ""} onChange={(e) => setNewSpecialDay((prev) => ({ ...prev, name: e.target.value }))} placeholder="e.g., New Year's Day" className="input-premium"/>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2 text-cream/80">Date</label>
                <input type="date" value={newSpecialDay.date || ""} onChange={(e) => setNewSpecialDay((prev) => ({ ...prev, date: e.target.value }))} className="input-premium"/>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2 text-cream/80">Status</label>
                <div className="flex gap-2">
                  <button onClick={() => setNewSpecialDay((prev) => ({ ...prev, isOpen: true }))} className={`flex-1 py-2 rounded-xl font-medium transition-colors ${newSpecialDay.isOpen
                ? "bg-gold text-white"
                : "bg-[#3E2D23] text-cream/50 hover:bg-[#3E2D23]/80"}`}>
                    Open
                  </button>
                  <button onClick={() => setNewSpecialDay((prev) => ({ ...prev, isOpen: false }))} className={`flex-1 py-2 rounded-xl font-medium transition-colors ${!newSpecialDay.isOpen
                ? "bg-red-500 text-white"
                : "bg-[#3E2D23] text-cream/50 hover:bg-[#3E2D23]/80"}`}>
                    Closed
                  </button>
                </div>
              </div>

              {newSpecialDay.isOpen && (<div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2 text-cream/80">Opens</label>
                    <input type="time" value={newSpecialDay.openTime || "09:00"} onChange={(e) => setNewSpecialDay((prev) => ({
                    ...prev,
                    openTime: e.target.value,
                }))} className="input-premium"/>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2 text-cream/80">Closes</label>
                    <input type="time" value={newSpecialDay.closeTime || "21:00"} onChange={(e) => setNewSpecialDay((prev) => ({
                    ...prev,
                    closeTime: e.target.value,
                }))} className="input-premium"/>
                  </div>
                </div>)}
            </div>

            <div className="flex gap-3 mt-6">
              <button onClick={() => setShowAddSpecial(false)} className="px-4 py-2 border border-[#3E2D23] text-cream hover:bg-[#3E2D23] rounded-lg transition-colors flex-1">
                Cancel
              </button>
              <button onClick={addSpecialDay} className="px-4 py-2 bg-gold text-white rounded-lg hover:bg-gold/90 transition-colors flex-1">
                Add Special Day
              </button>
            </div>
          </motion.div>
        </motion.div>)}
    </div>);
};
export default AdminHours;
