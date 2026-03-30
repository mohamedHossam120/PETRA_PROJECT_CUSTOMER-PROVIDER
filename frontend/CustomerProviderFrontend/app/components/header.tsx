import React, { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router";
import {
  User,
  Briefcase,
  UserCircle,
  LogOut,
  Menu,
  X,
  ChevronDown,
} from "lucide-react";
import { authProvider, type UserData } from "../utils/auth";

export const Header = ({ user }: { user: UserData | null }) => {
  const navigate = useNavigate();
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isSignUpOpen, setIsSignUpOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const profileRef = useRef<HTMLDivElement>(null);
  const signUpRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        profileRef.current &&
        !profileRef.current.contains(event.target as Node)
      ) {
        setIsProfileOpen(false);
      }
      if (
        signUpRef.current &&
        !signUpRef.current.contains(event.target as Node)
      ) {
        setIsSignUpOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = async () => {
    await authProvider.logout();
    setIsMobileMenuOpen(false);
    navigate("/");
  };

  const navItemStyles =
    "text-lg font-bold text-[#16423C] px-4 py-2 rounded-lg hover:bg-[#E9EFEC] hover:text-[#6A9C89] transition-all duration-200";

  return (
    <nav className="bg-white border-b border-[#C4DAD2] sticky top-0 z-[100] h-20 flex items-center">
      <div className="max-w-7xl mx-auto px-4 w-full flex justify-between items-center relative">
        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-black text-[#16423C] tracking-tighter"
        >
          LOGO
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-4">
          <Link to="/" className={navItemStyles}>
            Home
          </Link>
          <Link to="/category" className={navItemStyles}>
            Categories
          </Link>
          <Link to="/service" className={navItemStyles}>
            Services
          </Link>
        </div>

        {/* User Actions / Auth */}
        <div className="hidden md:flex items-center gap-4">
          {!user ? (
            <>
              <Link
                to="/login"
                className="p-3 font-bold text-lg text-[#16423C] hover:bg-[#E9EFEC] hover:text-[#6A9C89] rounded-lg  px-4 py-2 transition-colors"
              >
                Log In
              </Link>

              <div className="relative" ref={signUpRef}>
                <button
                  onClick={() => setIsSignUpOpen(!isSignUpOpen)}
                  className="bg-[#16423C] text-white px-4 py-2 rounded-lg text-lg font-bold hover:bg-[#6A9C89] transition-all flex items-center gap-2"
                >
                  Sign Up <ChevronDown size={18} />
                </button>

                {isSignUpOpen && (
                  <div className="absolute right-0 mt-2 w-64 bg-white border border-[#C4DAD2] rounded-xl shadow-2xl py-2 animate-in fade-in zoom-in-95 duration-150">
                    <Link
                      to="/customer/signup"
                      className="block px-6 py-4 text-sm font-bold text-[#16423C] hover:bg-[#E9EFEC]"
                      onClick={() => setIsSignUpOpen(false)}
                    >
                      Sign Up as a Customer
                    </Link>
                    <Link
                      to="/provider/signup"
                      className="block px-6 py-4 text-sm font-bold text-[#16423C] hover:bg-[#E9EFEC]"
                      onClick={() => setIsSignUpOpen(false)}
                    >
                      Sign Up as a Provider
                    </Link>
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="relative" ref={profileRef}>
              <button
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                className="flex items-center gap-3 px-5 py-3 bg-[#E9EFEC] text-[#16423C] rounded-lg font-bold text-lg border border-[#C4DAD2] hover:bg-[#D5E2DD] transition-colors"
              >
                <User size={20} /> {user.name}
              </button>
              {isProfileOpen && (
                <div className="absolute right-0 mt-2 w-64 bg-white border border-[#C4DAD2] rounded-xl shadow-2xl py-2 animate-in fade-in zoom-in-95 duration-150">
                  <Link
                    to={`/${user.role}/profile`}
                    className="flex items-center gap-3 px-6 py-4 text-sm font-bold text-[#16423C] hover:bg-[#E9EFEC]"
                    onClick={() => setIsProfileOpen(false)}
                  >
                    <UserCircle size={20} />{" "}
                    {user.role === "provider"
                      ? "Provider Dashboard"
                      : "Customer Dashboard"}
                  </Link>
                  <hr className="border-[#E9EFEC]" />
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-3 w-full px-6 py-4 bg-red-50 text-red-600 font-bold text-sm hover:bg-red-600 hover:text-white transition-colors"
                  >
                    <LogOut size={18} /> Logout
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden p-2 text-[#16423C]"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="absolute top-20 left-0 right-0 bg-white border-b border-[#C4DAD2] shadow-2xl md:hidden flex flex-col p-4 gap-2 animate-in slide-in-from-top duration-200">
            <Link
              to="/"
              className={navItemStyles}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              to="/category"
              className={navItemStyles}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Categories
            </Link>
            <Link
              to="/service"
              className={navItemStyles}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Services
            </Link>
            <hr className="my-2 border-[#E9EFEC]" />
            {!user ? (
              <div className="flex flex-col gap-2">
                <Link
                  to="/login"
                  className="p-3 font-bold text-lg text-[#16423C] hover:bg-[#E9EFEC] hover:text-[#6A9C89] rounded-lg"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Log In
                </Link>
                <div className="p-2 space-y-2">
                  <p className="text-xs font-bold text-[#6A9C89] uppercase px-1">
                    Sign Up
                  </p>
                  <Link
                    to="/customer/signup"
                    className="block p-3 text-sm font-bold text-[#16423C] bg-[#E9EFEC] rounded-lg"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    As a Customer
                  </Link>
                  <Link
                    to="/provider/signup"
                    className="block p-3 text-sm font-bold text-[#16423C] bg-[#E9EFEC] rounded-lg"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    As a Provider
                  </Link>
                </div>
              </div>
            ) : (
              <button
                onClick={handleLogout}
                className="p-3 font-bold text-lg text-red-600 bg-red-50 rounded-lg text-left"
              >
                Logout
              </button>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};
