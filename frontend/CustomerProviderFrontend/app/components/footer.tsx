import { Facebook, Instagram, Twitter } from "lucide-react";
import { Link } from "react-router";

export const Footer = () => (
  <footer className="bg-[#16423C] border-t border-[#6A9C89] pt-16 pb-8 mt-auto">
    <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
      {/* 1. Logo Section */}
      <div className="space-y-4">
        <div className="h-12 w-40 bg-white/10 border border-dashed border-[#6A9C89] flex items-center justify-center font-bold text-white rounded-lg">
          your logo
        </div>
        <p className="text-[13px] text-[#C4DAD2] leading-relaxed">
          Premium home services at your fingertips. Quality you can trust,
          professionals you can rely on.
        </p>
      </div>

      {/* 2. Company Links */}
      <div>
        <h4 className="font-bold text-white mb-6 text-sm uppercase tracking-widest">
          Our Company
        </h4>
        <ul className="text-[13px] text-[#C4DAD2] space-y-3">
          <li className="hover:text-white cursor-pointer transition-colors">
            About Us
          </li>
          <li className="hover:text-white cursor-pointer transition-colors">
            Our Blog
          </li>
          <li className="hover:text-white cursor-pointer transition-colors">
            Terms & Conditions
          </li>
          <li className="hover:text-white cursor-pointer transition-colors">
            Privacy Policy
          </li>
        </ul>
      </div>

      {/* 3. Contact Details */}
      <div>
        <h4 className="font-bold text-white mb-6 text-sm uppercase tracking-widest">
          Contact Us
        </h4>
        <ul className="text-[13px] text-[#C4DAD2] space-y-3">
          <li className="flex items-center gap-2">
            <span className="font-bold text-white">Phone:</span> 01257964836
          </li>
          <li className="flex items-center gap-2">
            <span className="font-bold text-white">Email:</span> Test@gmail.com
          </li>
          <li>Cairo, Egypt</li>
        </ul>
      </div>

      {/* 4. Services Overview */}
      <div>
        <h4 className="font-bold text-white mb-6 text-sm uppercase tracking-widest">
          Our Services
        </h4>
        <div className="grid grid-cols-2 gap-y-3 text-[13px] text-[#C4DAD2]">
          <span className="hover:text-white cursor-pointer transition-colors">
            Cleaning
          </span>
          <span className="hover:text-white cursor-pointer transition-colors">
            Plumbing
          </span>
          <span className="hover:text-white cursor-pointer transition-colors">
            Maintenance
          </span>
          <span className="hover:text-white cursor-pointer transition-colors">
            Painting
          </span>
          <span className="hover:text-white cursor-pointer transition-colors">
            Electrician
          </span>
          <span className="hover:text-white cursor-pointer transition-colors">
            Carpentry
          </span>
        </div>
      </div>
    </div>

    {/* Bottom Bar*/}
    <div className="max-w-7xl mx-auto px-4 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
      <p className="text-[11px] text-[#C4DAD2] uppercase tracking-widest">
        © 2024 Your Company. All rights reserved.
      </p>
      <div className="flex gap-6 text-[#C4DAD2]">
        <Facebook
          size={20}
          className="hover:text-white cursor-pointer transition-all hover:scale-110"
        />
        <Instagram
          size={20}
          className="hover:text-white cursor-pointer transition-all hover:scale-110"
        />
        <Twitter
          size={20}
          className="hover:text-white cursor-pointer transition-all hover:scale-110"
        />
      </div>
    </div>
  </footer>
);
