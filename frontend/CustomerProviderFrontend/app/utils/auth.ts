// app/utils/auth.ts

export interface UserData {
  name: string;
  email?: string; 
  role: "customer" | "provider";
  token?: string; 
}

export const authProvider = {
  getUser: async (): Promise<UserData | null> => {
    if (typeof window === "undefined") return null;

    try {
      const saved = localStorage.getItem("user_session");

      // الحماية هنا: لو القيمة null أو "undefined" أو خالية، ارجع null فوراً
      if (!saved || saved === "undefined" || saved === "null") {
        return null;
      }

      return JSON.parse(saved);
    } catch (error) {
      console.error("Auth Session Error:", error);
      // لو البيانات اللي متخزنة بايظة، بنظفها عشان الموقع ميقفش
      localStorage.removeItem("user_session");
      return null;
    }
  },

  login: async (userData: UserData) => {
    // تأكد إننا مش بنبعت قيمة undefined للـ setItem
    if (userData) {
      localStorage.setItem("user_session", JSON.stringify(userData));
    }
  },

  loginAsCustomer: async (name: string, email?: string) => {
    const customerUser: UserData = { 
      name, 
      role: "customer",
      email: email || "" 
    };
    localStorage.setItem("user_session", JSON.stringify(customerUser));
  },

  logout: async () => {
    localStorage.removeItem("user_session");
  },
};