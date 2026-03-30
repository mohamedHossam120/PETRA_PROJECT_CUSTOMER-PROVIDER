// CategoryCard
/* export const CategoryCard = ({ name, img }: { name: string; img: string }) => (
  <div className="bg-white border border-[#C4DAD2] overflow-hidden rounded-lg shadow-sm hover:shadow-md transition-all group cursor-pointer flex flex-col h-full">
    <div className="h-48 w-full bg-[#E9EFEC] overflow-hidden relative">
      <img
        src={img}
        alt={name}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
    </div>

    
    <div className="p-6 text-center flex flex-col items-center justify-center flex-grow">
      <h3 className="font-bold text-[#16423C] text-lg mb-2 uppercase tracking-widest">
        {name}
      </h3>
      <div className="text-sm text-[#9fa457]">★★★★★</div>
    </div>
  </div>
);
 */

// ServiceCard
import { User, Star, Tag, Clock, DollarSign } from "lucide-react";

export const ServiceCard = ({
  name,
  provider,
  price,
  pricingType,
  category,
  subCategory,
  rating,
  img,
}: {
  name: string;
  provider: string;
  price: number;
  pricingType: string;
  category: string;
  subCategory: string;
  rating: number;
  img?: string;
}) => (
  <div className="bg-white border border-[#C4DAD2] overflow-hidden rounded-2xl shadow-sm hover:shadow-xl transition-all group flex flex-col h-full">
    <div className="h-48 w-full bg-[#E9EFEC] overflow-hidden relative">
      <img
        src={img || "/product-600x400.png"}
        alt={name}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
      <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg flex items-center gap-1 text-[#e1d712] text-xs font-bold shadow-sm">
        <Star size={12} fill="currentColor" /> {rating}
      </div>
    </div>

    {/* Content */}
    <div className="p-5 flex flex-col flex-grow">
      <div className="flex justify-between items-start mb-2">
        <h3 className="font-bold text-[#16423C] text-lg capitalize">{name}</h3>
        <span className="text-[10px] font-black bg-[#E9EFEC] text-[#6A9C89] px-2 py-1 rounded uppercase">
          {category}
        </span>
      </div>

      <div className="flex items-center gap-2 text-[#6A9C89] text-xs mb-4">
        <Tag size={12} />
        <span>{subCategory}</span>
      </div>

      <div className="flex items-center gap-3 mb-6 p-2 bg-[#F8FAf9] rounded-xl">
        <div className="w-8 h-8 rounded-full bg-[#C4DAD2] flex items-center justify-center text-[#16423C]">
          <User size={14} />
        </div>
        <span className="text-sm font-bold text-[#16423C]">{provider}</span>
      </div>

      {/* Pricing and Action */}
      <div className="mt-auto flex items-center justify-between border-t border-[#E9EFEC] pt-4">
        <div>
          <div className="flex items-baseline gap-1">
            <span className="text-xl font-black text-[#16423C]">${price}</span>
            <span className="text-[10px] text-[#6A9C89] font-bold uppercase">
              {pricingType === "hourly" ? "/ hr" : "fixed"}
            </span>
          </div>
        </div>
        <button className="bg-[#16423C] text-white px-5 py-2.5 rounded-lg text-xs font-black uppercase hover:bg-[#6A9C89] transition-all active:scale-95 shadow-md">
          Book Now
        </button>
      </div>
    </div>
  </div>
);

// ProviderCard
export const ProviderCard = ({
  name,
  categories,
  img,
}: {
  name: string;
  categories: string[];
  img: string;
}) => {
  // Logic to view only the first two categories
  const displayedCategories = categories.slice(0, 2);

  return (
    <div className="bg-[#E9EFEC] rounded-2xl p-8 text-center border border-[#C4DAD2] hover:bg-white hover:shadow-xl transition-all duration-300 group">
      {/* Provider Avatar */}
      <div className="w-24 h-24 mx-auto mb-6 bg-white border-2 border-[#6A9C89] rounded-full overflow-hidden transition-transform duration-500 group-hover:scale-105">
        <img src={img} alt={name} className="w-full h-full object-cover" />
      </div>

      {/* Provider Name */}
      <h3 className="font-bold text-[#16423C] mb-2 text-xl capitalize">
        {name}
      </h3>

      {/* Categories List*/}
      <p className="text-xs text-[#6A9C89] font-bold mb-6 uppercase tracking-wider">
        {displayedCategories.join(" | ")}
      </p>

      {/* View Button */}
      <button className="bg-[#16423C] hover:bg-[#6A9C89] text-white px-10 py-2 text-xs font-bold uppercase rounded transition-colors shadow-md">
        View Profile
      </button>
    </div>
  );
};

export const CategoryPageCard = ({
  name,
  img,
  rating,
  subCategories,
  onClick,
}: {
  name: string;
  img: string;
  rating: number;
  subCategories: string[];
  onClick?: () => void;
}) => (
  <div
    onClick={onClick}
    className="bg-white border border-[#C4DAD2] overflow-hidden rounded-xl shadow-sm hover:shadow-xl transition-all group cursor-pointer flex flex-col h-full border-b-4 hover:border-b-[#6A9C89]"
  >
    {/* Image Container */}
    <div className="h-56 w-full bg-[#E9EFEC] overflow-hidden relative">
      <img
        src={img}
        alt={name}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
    </div>

    {/* Content Area */}
    <div className="p-6 flex flex-col flex-grow">
      <div className="flex justify-between items-start mb-3">
        <h3 className="font-bold text-[#16423C] text-xl uppercase tracking-wider">
          {name}
        </h3>
        <div className="flex items-center gap-1 text-[#ffdf29] bg-[#fbfbe8] px-2 py-1 rounded text-sm font-bold">
          <Star size={14} fill="currentColor" /> {rating.toFixed(1)}
        </div>
      </div>

      {/* Sub Categories */}
      <div className="flex flex-wrap gap-2 mt-auto">
        {subCategories.map((sub, idx) => (
          <span
            key={idx}
            className="text-[10px] font-bold text-[#6A9C89] bg-[#E9EFEC] px-3 py-1 rounded-full uppercase tracking-tighter"
          >
            {sub}
          </span>
        ))}
      </div>
    </div>
  </div>
);
