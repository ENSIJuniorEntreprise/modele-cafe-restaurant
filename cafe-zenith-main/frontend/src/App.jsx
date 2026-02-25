import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Menu from "./pages/Menu";
import Reservations from "./pages/Reservations";
import About from "./pages/About";
import Contact from "./pages/Contact";
import QRMenu from "./pages/QRMenu";
import { AdminLayout } from "./components/admin/AdminLayout";
import AdminLogin from "./pages/admin/AdminLogin";
import AdminOverview from "./pages/admin/AdminOverview";
import AdminMenu from "./pages/admin/AdminMenu";
import AdminReservations from "./pages/admin/AdminReservations";
import AdminOrders from "./pages/admin/AdminOrders";
import AdminQRCodes from "./pages/admin/AdminQRCodes";
import AdminHours from "./pages/admin/AdminHours";
import AdminAnalytics from "./pages/admin/AdminAnalytics";
import AdminSettings from "./pages/admin/AdminSettings";
import NotFound from "./pages/NotFound";
const queryClient = new QueryClient();
const App = () => (<QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <BrowserRouter>
        <Routes>
          {/* Customer-facing pages */}
          <Route path="/" element={<Index />}/>
          <Route path="/menu" element={<Menu />}/>
          <Route path="/reservations" element={<Reservations />}/>
          <Route path="/about" element={<About />}/>
          <Route path="/contact" element={<Contact />}/>
          <Route path="/qr-menu" element={<QRMenu />}/>
          <Route path="/login" element={<AdminLogin />}/>
          
          {/* Admin Dashboard */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminOverview />}/>
            <Route path="menu" element={<AdminMenu />}/>
            <Route path="reservations" element={<AdminReservations />}/>
            <Route path="orders" element={<AdminOrders />}/>
            <Route path="qr-codes" element={<AdminQRCodes />}/>
            <Route path="hours" element={<AdminHours />}/>
            <Route path="analytics" element={<AdminAnalytics />}/>
            <Route path="settings" element={<AdminSettings />}/>
          </Route>
          
          <Route path="*" element={<NotFound />}/>
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>);
export default App;
