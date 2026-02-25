import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CalendarDays, Clock, Users, ChevronLeft, ChevronRight, Check, Sparkles, CheckCircle } from "lucide-react";
import { format, addDays, startOfToday, isSameDay, isAfter } from "date-fns";
// import { fr } from "date-fns/locale"; 
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useToast } from "@/hooks/use-toast";

import useBackground from "@/hooks/useBackground";
import cafeInterior from "@/assets/cafe-interior.jpg";

const timeSlots = [
    "10:00", "10:30", "11:00", "11:30", "12:00", "12:30",
    "13:00", "13:30", "14:00", "14:30", "15:00", "15:30",
    "18:00", "18:30", "19:00", "19:30", "20:00", "20:30", "21:00",
];
const guestOptions = [1, 2, 3, 4, 5, 6, 7, 8];

// Simulate some booked slots
const bookedSlots = {
    "2025-01-31": ["12:00", "19:00", "19:30"],
    "2025-02-01": ["13:00", "20:00"],
};

const Reservations = () => {
    useBackground(cafeInterior);
    const { toast } = useToast();
    const today = startOfToday();
    const [selectedDate, setSelectedDate] = useState(today);
    const [selectedTime, setSelectedTime] = useState(null);
    const [guests, setGuests] = useState(2);
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        specialRequests: "",
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isConfirmed, setIsConfirmed] = useState(false);

    // Generate dates for the next 14 days
    const dates = Array.from({ length: 14 }, (_, i) => addDays(today, i));
    const dateKey = format(selectedDate, "yyyy-MM-dd");
    const bookedForDate = bookedSlots[dateKey] || [];

    const isTimeAvailable = (time) => {
        if (bookedForDate.includes(time))
            return false;
        // Check if time has passed for today
        if (isSameDay(selectedDate, today)) {
            const [hours, minutes] = time.split(":").map(Number);
            const slotTime = new Date();
            slotTime.setHours(hours, minutes, 0, 0);
            if (!isAfter(slotTime, new Date()))
                return false;
        }
        return true;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        
        try {
            const response = await fetch('/api/reservations', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    date: selectedDate,
                    time: selectedTime,
                    guests: guests,
                    name: formData.name,
                    email: formData.email,
                    phone: formData.phone,
                    specialRequests: formData.specialRequests
                }),
            });

            if (!response.ok) {
                throw new Error('Erreur lors de la réservation');
            }

            // const data = await response.json(); // If we needed back the created object

            setIsSubmitting(false);
            setIsConfirmed(true);
            toast({
                title: "Réservation Confirmée !",
                description: `Nous vous attendons le ${format(selectedDate, "EEEE d MMMM")} à ${selectedTime}.`,
                className: "bg-[#2B1E16] text-[#F5EBDD] border border-[#C07748]/30"
            });
        } catch (error) {
            console.error(error);
            setIsSubmitting(false);
            toast({
                title: "Erreur",
                description: "Une erreur est survenue lors de la réservation via le serveur.",
                variant: "destructive",
            });
        }
    };

    const canProceedToStep2 = selectedTime !== null;
    const canProceedToStep3 = formData.name && formData.email && formData.phone;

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

      <main className="pt-32 pb-20 px-6">
        
        {/* Header */}
        <section className="mx-auto max-w-4xl mb-16 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="mx-auto">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold tracking-widest uppercase bg-[#C07748]/10 text-[#C07748] mb-8 border border-[#C07748]/20">
              <CalendarDays className="w-3 h-3 text-[#C07748]"/>
              Réservations
            </span>
            <h1 className="font-serif text-5xl md:text-7xl font-medium mb-8 text-[#F5EBDD]">
              Réserver votre <span className="text-[#C07748] italic">Table</span>
            </h1>
            <p className="text-xl text-[#F5EBDD]/60 leading-relaxed font-light max-w-2xl mx-auto">
              Garantissez votre place pour une expérience culinaire inoubliable au cœur de l'ambiance Zénith.
            </p>
          </motion.div>
        </section>

        {/* Confirmation State */}
        <AnimatePresence mode="wait">
          {isConfirmed ? (
            <motion.section initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="mx-auto max-w-2xl">
              <div className="bg-[#2B1E16]/40 backdrop-blur-md border border-[#F5EBDD]/10 p-12 rounded-3xl text-center shadow-2xl relative overflow-hidden">
                 {/* Decor */}
                 <div className="absolute top-0 right-0 w-32 h-32 bg-[#C07748]/10 rounded-full blur-[50px] pointer-events-none"></div>

                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2, type: "spring", stiffness: 200 }} className="w-24 h-24 mx-auto mb-8 rounded-full bg-[#C07748]/20 flex items-center justify-center border border-[#C07748]/30">
                  <Check className="w-12 h-12 text-[#C07748]"/>
                </motion.div>

                <h2 className="font-serif text-3xl font-bold mb-4 text-[#F5EBDD]">
                  Réservation Confirmée !
                </h2>
                <p className="text-[#F5EBDD]/70 mb-10 font-light text-lg">
                  Un email de confirmation a été envoyé à <span className="text-[#C07748]">{formData.email}</span>
                </p>

                <div className="bg-[#1A120D]/60 border border-[#F5EBDD]/10 rounded-2xl p-8 mb-10 inline-block w-full">
                  <div className="grid grid-cols-3 gap-6 text-center divide-x divide-[#F5EBDD]/10">
                    <div className="px-2">
                      <CalendarDays className="w-6 h-6 mx-auto mb-3 text-[#C07748]"/>
                      <p className="text-xs uppercase tracking-widest text-[#F5EBDD]/50 mb-1">Date</p>
                      <p className="font-bold text-[#F5EBDD]">{format(selectedDate, "d MMM yyyy")}</p>
                    </div>
                    <div className="px-2">
                      <Clock className="w-6 h-6 mx-auto mb-3 text-[#C07748]"/>
                      <p className="text-xs uppercase tracking-widest text-[#F5EBDD]/50 mb-1">Heure</p>
                      <p className="font-bold text-[#F5EBDD]">{selectedTime}</p>
                    </div>
                    <div className="px-2">
                      <Users className="w-6 h-6 mx-auto mb-3 text-[#C07748]"/>
                      <p className="text-xs uppercase tracking-widest text-[#F5EBDD]/50 mb-1">Invités</p>
                      <p className="font-bold text-[#F5EBDD]">{guests}</p>
                    </div>
                  </div>
                </div>

                <button onClick={() => {
                setIsConfirmed(false);
                setStep(1);
                setSelectedTime(null);
                setFormData({ name: "", email: "", phone: "", specialRequests: "" });
            }} className="px-8 py-4 bg-[#C07748] text-[#1A120D] rounded-full font-bold uppercase tracking-widest hover:bg-[#F5EBDD] hover:text-[#1A120D] transition-all transform hover:-translate-y-1 shadow-[0_0_20px_rgba(192,119,72,0.3)]">
                  Nouvelle Réservation
                </button>
              </div>
            </motion.section>
          ) : (
            <section className="mx-auto max-w-4xl">
              {/* Progress Steps */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="flex items-center justify-center gap-4 mb-16">
                {[1, 2, 3].map((s) => (
                  <div key={s} className="flex items-center gap-4">
                    <motion.div animate={{
                    scale: step === s ? 1.1 : 1,
                    backgroundColor: step >= s ? "#C07748" : "rgba(245, 235, 221, 0.1)",
                    color: step >= s ? "#1A120D" : "#F5EBDD",
                    borderColor: step >= s ? "#C07748" : "rgba(245, 235, 221, 0.1)"
                }} className="w-10 h-10 rounded-full border flex items-center justify-center text-sm font-bold transition-colors">
                      {step > s ? (<Check className="w-5 h-5"/>) : (<span>{s}</span>)}
                    </motion.div>
                    {s < 3 && (<div className={`w-16 md:w-24 h-0.5 rounded-full ${step > s ? "bg-[#C07748]" : "bg-[#F5EBDD]/10"}`}/>)}
                  </div>
                ))}
              </motion.div>

              {/* Step Content */}
              <AnimatePresence mode="wait">
                {step === 1 && (
                  <motion.div key="step1" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="space-y-8">
                    
                    {/* Date Selection */}
                    <div className="bg-[#2B1E16]/40 backdrop-blur-md p-8 rounded-3xl border border-[#F5EBDD]/10 shadow-lg group hover:border-[#C07748]/30 transition-colors">
                      <h3 className="font-serif text-2xl font-bold mb-8 flex items-center gap-3 text-[#F5EBDD]">
                        <CalendarDays className="w-6 h-6 text-[#C07748]"/>
                        Choisir une Date
                      </h3>
                      <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
                        {dates.map((date) => (
                          <motion.button key={date.toISOString()} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => {
                        setSelectedDate(date);
                        setSelectedTime(null);
                    }} className={`flex-shrink-0 w-24 py-6 rounded-2xl text-center transition-all duration-300 border ${isSameDay(date, selectedDate)
                        ? "bg-[#C07748] text-[#1A120D] border-[#C07748] shadow-[0_0_15px_rgba(192,119,72,0.4)]"
                        : "bg-[#F5EBDD]/5 border-transparent text-[#F5EBDD]/60 hover:bg-[#F5EBDD]/10 hover:border-[#C07748]/30 hover:text-[#F5EBDD]"}`}>
                            <p className="text-xs uppercase tracking-widest mb-2 font-bold opacity-80">
                              {format(date, "EEE")}
                            </p>
                            <p className="text-3xl font-serif font-bold mb-1">{format(date, "d")}</p>
                            <p className="text-xs uppercase tracking-widest mt-1 font-bold opacity-80">
                              {format(date, "MMM")}
                            </p>
                          </motion.button>
                        ))}
                      </div>
                    </div>

                    {/* Guest Selection */}
                    <div className="bg-[#2B1E16]/40 backdrop-blur-md p-8 rounded-3xl border border-[#F5EBDD]/10 shadow-lg group hover:border-[#C07748]/30 transition-colors">
                      <h3 className="font-serif text-2xl font-bold mb-8 flex items-center gap-3 text-[#F5EBDD]">
                        <Users className="w-6 h-6 text-[#C07748]"/>
                        Nombre de Personnes
                      </h3>
                      <div className="flex gap-4 flex-wrap">
                        {guestOptions.map((num) => (
                          <motion.button key={num} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => setGuests(num)} className={`w-16 h-16 rounded-2xl font-bold text-lg transition-all duration-300 border ${guests === num
                        ? "bg-[#C07748] text-[#1A120D] border-[#C07748] shadow-[0_0_15px_rgba(192,119,72,0.4)]"
                        : "bg-[#F5EBDD]/5 text-[#F5EBDD]/60 border-transparent hover:bg-[#F5EBDD]/10 hover:border-[#C07748]/30 hover:text-[#F5EBDD]"}`}>
                            {num}
                          </motion.button>
                        ))}
                      </div>
                    </div>

                    {/* Time Selection */}
                    <div className="bg-[#2B1E16]/40 backdrop-blur-md p-8 rounded-3xl border border-[#F5EBDD]/10 shadow-lg group hover:border-[#C07748]/30 transition-colors">
                      <h3 className="font-serif text-2xl font-bold mb-8 flex items-center gap-3 text-[#F5EBDD]">
                        <Clock className="w-6 h-6 text-[#C07748]"/>
                        Choisir une Heure
                      </h3>
                      <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
                        {timeSlots.map((time) => {
                    const available = isTimeAvailable(time);
                    return (<motion.button key={time} whileHover={available ? { scale: 1.05 } : {}} whileTap={available ? { scale: 0.95 } : {}} onClick={() => available && setSelectedTime(time)} disabled={!available} className={`py-4 rounded-xl font-bold text-sm transition-all duration-300 border ${selectedTime === time
                            ? "bg-[#C07748] text-[#1A120D] border-[#C07748] shadow-[0_0_15px_rgba(192,119,72,0.4)]"
                            : available
                                ? "bg-[#F5EBDD]/5 text-[#F5EBDD]/80 border-transparent hover:bg-[#F5EBDD]/10 hover:border-[#C07748]/30 hover:text-[#F5EBDD]"
                                : "bg-[#1A120D]/40 text-[#F5EBDD]/20 cursor-not-allowed border-transparent"}`}>
                              {time}
                            </motion.button>);
                })}
                      </div>
                    </div>

                    <div className="flex justify-end pt-8">
                      <button onClick={() => setStep(2)} disabled={!canProceedToStep2} className="px-8 py-4 bg-[#F5EBDD] text-[#1A120D] rounded-full font-bold uppercase tracking-widest disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-3 hover:bg-[#C07748] hover:text-[#1A120D] transition-all duration-300 shadow-lg">
                        Continuer
                        <ChevronRight className="w-5 h-5"/>
                      </button>
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="bg-[#2B1E16]/40 backdrop-blur-md p-8 rounded-3xl border border-[#F5EBDD]/10 shadow-xl">
                    <h3 className="font-serif text-2xl font-bold mb-8 flex items-center gap-3 text-[#F5EBDD]">
                      <Sparkles className="w-6 h-6 text-[#C07748]"/>
                      Vos Coordonnées
                    </h3>

                    <form className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-xs font-bold uppercase tracking-widest text-[#F5EBDD]/60 mb-2">Nom *</label>
                          <input type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} placeholder="Votre nom" className="w-full bg-[#1A120D]/60 border border-[#F5EBDD]/10 rounded-xl px-4 py-3 text-[#F5EBDD] placeholder:text-[#F5EBDD]/20 focus:outline-none focus:ring-1 focus:ring-[#C07748]/50 focus:border-[#C07748]/50 transition-all" required/>
                        </div>
                        <div>
                          <label className="block text-xs font-bold uppercase tracking-widest text-[#F5EBDD]/60 mb-2">Téléphone *</label>
                          <input type="tel" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} placeholder="06 12 34 56 78" className="w-full bg-[#1A120D]/60 border border-[#F5EBDD]/10 rounded-xl px-4 py-3 text-[#F5EBDD] placeholder:text-[#F5EBDD]/20 focus:outline-none focus:ring-1 focus:ring-[#C07748]/50 focus:border-[#C07748]/50 transition-all" required/>
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold uppercase tracking-widest text-[#F5EBDD]/60 mb-2">Email *</label>
                        <input type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} placeholder="votre@email.com" className="w-full bg-[#1A120D]/60 border border-[#F5EBDD]/10 rounded-xl px-4 py-3 text-[#F5EBDD] placeholder:text-[#F5EBDD]/20 focus:outline-none focus:ring-1 focus:ring-[#C07748]/50 focus:border-[#C07748]/50 transition-all" required/>
                      </div>

                      <div>
                        <label className="block text-xs font-bold uppercase tracking-widest text-[#F5EBDD]/60 mb-2">Demandes Spéciales</label>
                        <textarea value={formData.specialRequests} onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })} placeholder="Allergies, anniversaire, emplacement préféré..." rows={4} className="w-full bg-[#1A120D]/60 border border-[#F5EBDD]/10 rounded-xl px-4 py-3 text-[#F5EBDD] placeholder:text-[#F5EBDD]/20 focus:outline-none focus:ring-1 focus:ring-[#C07748]/50 focus:border-[#C07748]/50 transition-all resize-none"/>
                      </div>
                    </form>

                    <div className="flex justify-between mt-12">
                      <button onClick={() => setStep(1)} className="px-6 py-3 border border-[#F5EBDD]/20 rounded-xl text-[#F5EBDD] flex items-center gap-2 hover:bg-[#F5EBDD]/5 transition-colors font-bold text-sm uppercase tracking-wider">
                        <ChevronLeft className="w-4 h-4"/>
                        Retour
                      </button>
                      <button onClick={() => setStep(3)} disabled={!canProceedToStep3} className="px-8 py-3 bg-[#C07748] text-[#1A120D] rounded-full font-bold uppercase tracking-widest disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-3 hover:bg-[#F5EBDD] hover:text-[#1A120D] transition-all shadow-lg">
                        Vérifier
                        <ChevronRight className="w-5 h-5"/>
                      </button>
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="bg-[#2B1E16]/40 backdrop-blur-md p-8 rounded-3xl border border-[#F5EBDD]/10 shadow-xl">
                    <h3 className="font-serif text-2xl font-bold mb-8 flex items-center gap-3 text-[#F5EBDD]">
                      <Check className="w-6 h-6 text-[#C07748]"/>
                      Récapitulatif
                    </h3>

                    <div className="space-y-6">
                      {/* Booking Summary */}
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-8 bg-[#1A120D]/60 border border-[#F5EBDD]/5 rounded-2xl">
                        <div className="text-center md:border-r border-[#F5EBDD]/10">
                          <CalendarDays className="w-8 h-8 mx-auto mb-3 text-[#C07748]"/>
                          <p className="text-xs uppercase tracking-widest text-[#F5EBDD]/50 mb-1">Date</p>
                          <p className="font-bold text-[#F5EBDD]">{format(selectedDate, "EEE, d MMM")}</p>
                        </div>
                        <div className="text-center md:border-r border-[#F5EBDD]/10">
                          <Clock className="w-8 h-8 mx-auto mb-3 text-[#C07748]"/>
                          <p className="text-xs uppercase tracking-widest text-[#F5EBDD]/50 mb-1">Heure</p>
                          <p className="font-bold text-[#F5EBDD]">{selectedTime}</p>
                        </div>
                        <div className="text-center">
                          <Users className="w-8 h-8 mx-auto mb-3 text-[#C07748]"/>
                          <p className="text-xs uppercase tracking-widest text-[#F5EBDD]/50 mb-1">Invités</p>
                          <p className="font-bold text-[#F5EBDD]">{guests} {guests === 1 ? "Personne" : "Personnes"}</p>
                        </div>
                      </div>

                      {/* Guest Details */}
                      <div className="p-8 rounded-2xl bg-[#1A120D]/40 border border-[#F5EBDD]/5 space-y-4">
                        <h4 className="font-serif text-lg font-bold text-[#F5EBDD] mb-4">Informations de Contact</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-[#F5EBDD]/80">
                            <p className="flex items-center gap-2"><span className="text-[#C07748] uppercase text-xs font-bold w-20">Nom:</span> <span className="font-medium">{formData.name}</span></p>
                            <p className="flex items-center gap-2"><span className="text-[#C07748] uppercase text-xs font-bold w-20">Email:</span> <span className="font-medium">{formData.email}</span></p>
                            <p className="flex items-center gap-2"><span className="text-[#C07748] uppercase text-xs font-bold w-20">Tel:</span> <span className="font-medium">{formData.phone}</span></p>
                        </div>
                        {formData.specialRequests && (
                        <div className="pt-4 border-t border-dashed border-[#F5EBDD]/10 mt-4">
                            <span className="text-[#C07748] uppercase text-xs font-bold block mb-2">Notes:</span> 
                            <p className="font-medium italic text-[#F5EBDD]/80 bg-[#2B1E16] p-3 rounded-lg border border-[#F5EBDD]/5">{formData.specialRequests}</p>
                        </div>
                        )}
                      </div>
                    </div>

                    <div className="flex justify-between mt-12">
                      <button onClick={() => setStep(2)} className="px-6 py-3 border border-[#F5EBDD]/20 rounded-xl text-[#F5EBDD] flex items-center gap-2 hover:bg-[#F5EBDD]/5 transition-colors font-bold text-sm uppercase tracking-wider">
                        <ChevronLeft className="w-4 h-4"/>
                        Retour
                      </button>
                      <button onClick={handleSubmit} disabled={isSubmitting} className="px-8 py-3 bg-[#C07748] text-[#1A120D] rounded-full font-bold uppercase tracking-widest disabled:opacity-50 flex items-center gap-3 hover:bg-[#F5EBDD] hover:text-[#1A120D] transition-all shadow-[0_0_20px_rgba(192,119,72,0.3)]">
                        {isSubmitting ? (
                          <>
                            <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }} className="w-5 h-5 border-2 border-[#1A120D]/30 border-t-[#1A120D] rounded-full"/>
                            Confirmation...
                          </>
                        ) : (
                          <>
                            <CheckCircle className="w-5 h-5"/>
                            Confirmer
                          </>
                        )}
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </section>
          )}
        </AnimatePresence>
      </main>

      <div className="relative z-10">
        <Footer />
      </div>
     </div>
    </div>
    );
};

export default Reservations;
