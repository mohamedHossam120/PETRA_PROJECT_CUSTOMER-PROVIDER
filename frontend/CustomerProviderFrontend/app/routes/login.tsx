import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom"; 
import { Lock, Mail, Eye, EyeOff, LogIn, UserPlus } from "lucide-react";
import { authProvider } from "../utils/auth";

export default function Login() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ email: "", password: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch("http://localhost:5000/api/users/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        authProvider.login({
          token: data.token,
          role: data.role,
          name: data.name,
        });

        navigate("/");
        
      } else {
        alert(data.message || "Email or Password incorrect");
      }
    } catch (err) {
      alert("Server Connection Error! Please check if the backend is running.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#E9EFEC] p-4 font-sans">
      <div className="max-w-md w-full space-y-8 bg-white p-8 rounded-xl shadow-lg border border-[#C4DAD2]">
        <div className="text-center">
          <div className="mx-auto h-16 w-48 bg-[#E9EFEC] border border-dashed border-[#6A9C89] flex items-center justify-center rounded-lg text-xl text-[#16423C] font-bold mb-6">
            Petra Logo
          </div>
          <h2 className="text-2xl font-bold text-[#16423C]">Welcome Back</h2>
          <p className="text-[#6A9C89] text-sm mt-1">Please enter your details</p>
        </div>

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-4">
            <div className="space-y-1">
              <label className="text-sm font-semibold text-[#16423C]">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-2.5 h-5 w-5 text-[#6A9C89]" />
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full pl-10 pr-3 py-2 border border-[#C4DAD2] rounded-lg focus:ring-2 focus:ring-[#6A9C89] outline-none text-sm transition-all"
                  placeholder="user@example.com"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-sm font-semibold text-[#16423C]">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-2.5 h-5 w-5 text-[#6A9C89]" />
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="w-full pl-10 pr-10 py-2 border border-[#C4DAD2] rounded-lg focus:ring-2 focus:ring-[#6A9C89] outline-none text-sm transition-all"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-2.5 text-[#6A9C89] hover:text-[#16423C]"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full flex justify-center items-center gap-2 py-3 font-bold rounded-lg text-white transition-all shadow-md ${
              loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-[#16423C] hover:bg-[#6A9C89] active:scale-[0.98]'
            }`}
          >
            <LogIn size={20} />
            {loading ? "Signing In..." : "Sign In"}
          </button>
        </form>

        <div className="mt-6 pt-6 border-t border-[#C4DAD2] text-center space-y-3">
            <Link to="/customer/signup" className="text-[#16423C] font-bold hover:underline text-sm flex items-center justify-center gap-1 transition-colors">
              Sign Up As Customer <UserPlus size={16} />
            </Link>
            <Link to="/provider/signup" className="text-[#16423C] font-bold hover:underline text-sm flex items-center justify-center gap-1 transition-colors">
              Sign Up As Provider <UserPlus size={16} />
            </Link>
        </div>

        <p className="text-center text-[10px] text-[#6A9C89] mt-4">
          © {new Date().getFullYear()} Petra Home Services. All rights reserved.
        </p>
      </div>
    </div>
  );
}