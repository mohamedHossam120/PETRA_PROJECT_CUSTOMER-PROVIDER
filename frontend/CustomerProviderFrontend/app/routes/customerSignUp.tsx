import React, { useState } from "react";
import { Link, useNavigate } from "react-router";
import { UserPlus, ArrowRight, Loader2 } from "lucide-react";
import { authProvider } from "~/utils/auth";

export default function CustomerSignUp() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false); // حالة التحميل
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
    phoneNumber: "",
    city: "",
    address: "",
  });

  // تحديث الـ State عند الكتابة
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // تأكيد بسيط قبل الإرسال
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    try {
      setIsLoading(true);
      
      // الربط مع الـ API
      const response = await fetch("http://localhost:5000/api/users/register/customer", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        // لو التسجيل نجح، سجل دخول تلقائياً
        await authProvider.loginAsCustomer(data.user?.firstName || formData.firstName);
        console.log("Registration Successful:", data);
        navigate("/");
      } else {
        // إظهار الخطأ الراجع من السيرفر
        alert(data.message || "Registration failed. Please try again.");
      }
    } catch (error) {
      console.error("Connection Error:", error);
      alert("Could not connect to server. Check if backend is running.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#E9EFEC] via-[#C4DAD2] to-[#E9EFEC] flex flex-col items-center justify-center p-4 py-12 relative overflow-hidden">
      <h1 className="text-4xl md:text-5xl font-bold text-[#16423C] mb-8 text-center drop-shadow-sm relative z-10">
        Customer Sign Up
      </h1>

      <div className="max-w-4xl w-full bg-white/90 backdrop-blur-md rounded-xl shadow-2xl border border-[#C4DAD2] overflow-hidden relative z-10">
        <form onSubmit={handleSignUp} className="p-8 md:p-12 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
            {[
              { label: "First Name *", name: "firstName", type: "text" },
              { label: "Last Name *", name: "lastName", type: "text" },
              { label: "Email *", name: "email", type: "email" },
              { label: "Phone Number *", name: "phoneNumber", type: "tel" },
              { label: "Password *", name: "password", type: "password" },
              { label: "Confirm Password *", name: "confirmPassword", type: "password" },
              { label: "City *", name: "city", type: "text" },
              { label: "Address", name: "address", type: "text" },
            ].map((field) => (
              <div key={field.name} className="space-y-2">
                <label className="text-sm font-bold text-[#16423C]">
                  {field.label}
                </label>
                <input
                  required={field.label.includes("*")}
                  type={field.type}
                  name={field.name}
                  value={(formData as any)[field.name]} // ربط القيمة بالـ State
                  onChange={handleChange} // تفعيل التغيير
                  placeholder={field.label.replace(" *", "")}
                  className="w-full px-4 py-3 rounded-md border border-[#C4DAD2] bg-[#E9EFEC] focus:ring-2 focus:ring-[#16423C] outline-none transition-all placeholder:text-[#6A9C89]/50"
                />
              </div>
            ))}
          </div>

          <div className="flex justify-end pt-4">
            <button
              type="submit"
              disabled={isLoading}
              className="bg-[#16423C] text-white px-12 py-3 rounded-md font-bold text-lg hover:bg-[#6A9C89] transition-all shadow-lg flex items-center gap-2 disabled:opacity-50"
            >
              {isLoading ? (
                <>Processing... <Loader2 className="animate-spin" size={20} /></>
              ) : (
                <>Sign Up <UserPlus size={20} /></>
              )}
            </button>
          </div>
        </form>

        <div className="bg-[#E9EFEC]/80 p-6 border-t border-[#C4DAD2] text-center space-y-3">
          <p className="text-[#16423C] font-medium">
            Already Have Account?{" "}
            <Link to="/login" className="font-bold hover:underline decoration-2">Sign In</Link>
          </p>
          <p className="text-[#16423C] font-medium flex items-center justify-center gap-2">
            Want to Sign Up as Provider?
            <Link to="/provider/signup" className="font-bold hover:underline flex items-center gap-1">
              Click here <ArrowRight size={16} />
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}