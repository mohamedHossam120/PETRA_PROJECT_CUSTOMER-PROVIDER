import React, { useMemo, useState } from "react";
import {
  Search,
  Filter,
  RotateCcw,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { Header } from "../components/header";
import { Footer } from "../components/footer";
import { ServiceCard } from "../components/cards";
import { authProvider } from "../utils/auth";
import {
  useLoaderData,
  type ClientLoaderFunctionArgs,
  useSearchParams,
} from "react-router";

export async function clientLoader({ request }: ClientLoaderFunctionArgs) {
  const user = await authProvider.getUser();
  return { user };
}

interface Service {
  id: number;
  name: string;
  provider: string;
  category: string;
  subCategory: string;
  price: number;
  pricingType: "fixed" | "hourly";
  rating: number;
  img?: string;
}

const MOCK_SERVICES: Service[] = [
  {
    id: 1,
    name: "Deep Kitchen Cleaning",
    provider: "Mohamed",
    category: "Cleaning",
    subCategory: "Deep Clean",
    price: 80,
    pricingType: "fixed",
    rating: 3.8,
    img: "/cleaning.avif",
  },
  {
    id: 2,
    name: "Leaky Pipe Repair",
    provider: "Ahmed",
    category: "Plumbing",
    subCategory: "Leaks",
    price: 50,
    pricingType: "hourly",
    rating: 4.5,
  },
  {
    id: 3,
    name: "Full House Painting",
    provider: "Sayed",
    category: "Painting",
    subCategory: "Interior",
    price: 300,
    pricingType: "fixed",
    rating: 4.9,
    img: "/painting.avif",
  },
  {
    id: 4,
    name: "Electrical Wiring",
    provider: "Ali",
    category: "Electrician",
    subCategory: "Wiring",
    price: 60,
    pricingType: "hourly",
    rating: 4.7,
    img: "/electrician.avif",
  },
];

export default function ServicesPage() {
  const { user } = useLoaderData<typeof clientLoader>();
  const [searchParams, setSearchParams] = useSearchParams();
  const [isFilterOpen, setIsFilterOpen] = useState(false); // Mobile filter toggle

  const searchQuery = searchParams.get("search") || "";
  const categoryFilter = searchParams.get("category") || "";
  const minPriceFilter = Number(searchParams.get("minPrice")) || 0;
  const maxPriceFilter = Number(searchParams.get("maxPrice")) || 1000;
  const ratingFilter = Number(searchParams.get("rating")) || 0;

  const updateFilters = (
    newFilters: Record<string, string | number | undefined>,
  ) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      Object.entries(newFilters).forEach(([key, value]) => {
        if (value === "" || value === 0 || value === undefined) {
          next.delete(key);
        } else {
          next.set(key, String(value));
        }
      });
      return next;
    });
  };

  const toggleRating = (rate: number) => {
    updateFilters({ rating: ratingFilter === rate ? 0 : rate });
  };

  const filteredServices = useMemo(() => {
    return MOCK_SERVICES.filter((s) => {
      const matchesSearch =
        s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.provider.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCategory =
        categoryFilter === "" || s.category === categoryFilter;
      const matchesPrice =
        s.price >= minPriceFilter && s.price <= maxPriceFilter;
      const matchesRating = ratingFilter === 0 || s.rating >= ratingFilter;

      return matchesSearch && matchesCategory && matchesPrice && matchesRating;
    });
  }, [
    searchQuery,
    categoryFilter,
    minPriceFilter,
    maxPriceFilter,
    ratingFilter,
  ]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FDFDFD]">
      <Header user={user} />

      {/* Hero / Search Area */}
      <section className="bg-[#16423C] pt-10 pb-16 md:pt-12 md:pb-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-4xl font-black text-white mb-6 md:mb-8 tracking-tight">
            FIND THE <span className="text-[#6A9C89]">PERFECT</span> SERVICE
          </h1>
          <div className="max-w-2xl mx-auto relative">
            <Search
              className="absolute left-5 top-1/2 -translate-y-1/2 text-[#6A9C89]"
              size={20}
            />
            <input
              type="text"
              placeholder="Search services or providers..."
              className="w-full pl-12 md:pl-14 pr-6 py-4 md:py-5 rounded-2xl bg-white shadow-2xl outline-none focus:ring-4 focus:ring-[#6A9C89]/20 font-bold text-[#16423C]"
              value={searchQuery}
              onChange={(e) => updateFilters({ search: e.target.value })}
            />
          </div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 py-8 md:py-12 w-full flex flex-col md:flex-row gap-8">
        {/* Filters Sidebar */}
        <aside
          className={`w-full md:w-72 bg-white p-6 rounded-2xl border border-[#C4DAD2] h-fit md:sticky md:top-28 transition-all duration-300`}
        >
          <div className="flex items-center justify-between">
            <h3 className="font-black text-[#16423C] uppercase text-sm tracking-widest flex items-center gap-2">
              <Filter size={16} /> Filters
            </h3>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSearchParams({})}
                className="text-[#6A9C89] hover:text-[#16423C] transition-colors"
                title="Reset Filters"
              >
                <RotateCcw size={16} />
              </button>
              {/* Mobile Toggle Button */}
              <button
                className="md:hidden text-[#16423C]"
                onClick={() => setIsFilterOpen(!isFilterOpen)}
              >
                {isFilterOpen ? (
                  <ChevronUp size={20} />
                ) : (
                  <ChevronDown size={20} />
                )}
              </button>
            </div>
          </div>

          {/* Collapsible Content for Mobile */}
          <div
            className={`${isFilterOpen ? "block" : "hidden"} md:block mt-8 space-y-8`}
          >
            {/* Category Filter */}
            <div>
              <label className="block text-xs font-black text-[#16423C] mb-3 uppercase opacity-50">
                Category
              </label>
              <select
                className="w-full p-3 bg-[#E9EFEC] border-none rounded-xl font-bold text-[#16423C] text-sm appearance-none"
                value={categoryFilter}
                onChange={(e) => updateFilters({ category: e.target.value })}
              >
                <option value="">All Categories</option>
                <option value="Cleaning">Cleaning</option>
                <option value="Plumbing">Plumbing</option>
                <option value="Painting">Painting</option>
                <option value="Electrician">Electrician</option>
              </select>
            </div>

            {/* Price Range Inputs */}
            <div className="space-y-4">
              <label className="block text-xs font-black text-[#16423C] uppercase opacity-50">
                Price Range
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  placeholder="Min"
                  className="w-full p-2 bg-[#E9EFEC] rounded-lg text-sm font-bold text-[#16423C]"
                  value={minPriceFilter || 0}
                  onChange={(e) => updateFilters({ minPrice: e.target.value })}
                />
                <span className="text-[#C4DAD2]">-</span>
                <input
                  type="number"
                  placeholder="Max"
                  className="w-full p-2 bg-[#E9EFEC] rounded-lg text-sm font-bold text-[#16423C]"
                  value={maxPriceFilter || ""}
                  onChange={(e) => updateFilters({ maxPrice: e.target.value })}
                />
              </div>
            </div>

            {/* Deselectable Rating Filter */}
            <div>
              <label className="block text-xs font-black text-[#16423C] mb-3 uppercase opacity-50">
                Minimum Rating
              </label>
              <div className="grid grid-cols-2 gap-2">
                {[4, 3, 2, 1].map((star) => (
                  <button
                    key={star}
                    onClick={() => toggleRating(star)}
                    className={`py-2 rounded-lg text-xs font-bold transition-all border-2 ${
                      ratingFilter === star
                        ? "bg-[#16423C] text-white border-[#16423C]"
                        : "bg-[#E9EFEC] text-[#16423C] border-transparent hover:border-[#C4DAD2]"
                    }`}
                  >
                    {star}+ ⭐
                  </button>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* Results Grid */}
        <div className="flex-1">
          <div className="mb-6 flex justify-between items-center">
            <p className="text-[#6A9C89] font-bold text-sm md:text-base">
              {filteredServices.length} services found
            </p>
          </div>

          {filteredServices.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {filteredServices.map((service) => (
                <ServiceCard key={service.id} {...service} />
              ))}
            </div>
          ) : (
            <div className="py-16 md:py-20 text-center bg-[#E9EFEC] rounded-3xl border-2 border-dashed border-[#C4DAD2] px-4">
              <p className="text-[#16423C] font-bold">
                No services match your criteria.
              </p>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
