import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import api from "@/lib/api";

const AdminLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    const userInfo = localStorage.getItem("userInfo");
    if (userInfo) {
      navigate("/admin");
    }
  }, [navigate]);

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post("/auth/login", { email, password });
      
      localStorage.setItem("userInfo", JSON.stringify(data));
      
      toast({
        title: "Login Successful",
        description: "Welcome back, Admin!",
      });
      
      navigate("/admin");
    } catch (err) {
      toast({
        variant: "destructive",
        title: "Login Failed",
        description: err.response?.data?.message || err.message,
      });
    }
  };

  return (
    <div className="min-h-screen bg-espresso flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-[#1E140F] border border-[#3E2D23] rounded-xl shadow-2xl p-8 animate-in fade-in zoom-in duration-500">
        <div className="text-center mb-8 space-y-2">
          <h1 className="text-3xl font-serif font-bold text-cream">System Login</h1>
          <p className="text-cream/60">Enter your credentials to access the admin dashboard</p>
        </div>
        
        <form onSubmit={submitHandler} className="space-y-6">
            <div className="space-y-2">
              <label htmlFor="email" className="block text-sm font-medium text-cream/80">Email</label>
              <input
                id="email"
                type="email"
                placeholder="admin@cafezenith.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-4 py-3 bg-[#251A14] border border-[#3E2D23] rounded-lg text-cream placeholder:text-cream/30 focus:outline-none focus:border-gold transition-colors"
              />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label htmlFor="password" className="block text-sm font-medium text-cream/80">Password</label>
              </div>
              <input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full px-4 py-3 bg-[#251A14] border border-[#3E2D23] rounded-lg text-cream placeholder:text-cream/30 focus:outline-none focus:border-gold transition-colors"
              />
            </div>
            
            <button
              type="submit"
              className="w-full py-3 px-4 bg-gold text-white font-semibold rounded-lg hover:bg-gold/90 transition-colors shadow-lg shadow-gold/20"
            >
              Sign In
            </button>
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;
