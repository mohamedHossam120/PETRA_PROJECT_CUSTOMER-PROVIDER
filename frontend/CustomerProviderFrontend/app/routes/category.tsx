// src/pages/categories.tsx
import { useState } from "react";
import { Search, Filter } from "lucide-react";
import { Header } from "../components/header";
import { Footer } from "../components/footer";
import { CategoryPageCard } from "../components/cards";
import { useLoaderData, type ClientLoaderFunctionArgs } from "react-router";
import { authProvider } from "../utils/auth";
import { useNavigate } from "react-router";

export async function clientLoader({ request }: ClientLoaderFunctionArgs) {
  const user = await authProvider.getUser();
  return { user };
}

const CATEGORY_DATA = [
  {
    name: "Cleaning",
    img: "/cleaning.avif",
    rating: 4.8,
    subs: ["Deep Clean", "Regular", "Office"],
  },
  {
    name: "Carpentry",
    img: "/carpentry.avif",
    rating: 4.5,
    subs: ["Furniture", "Repair", "Installation"],
  },
  {
    name: "Electrician",
    img: "/electrician.avif",
    rating: 4.9,
    subs: ["Wiring", "Lighting", "Appliance"],
  },
  {
    name: "Plumbing",
    img: "/plumbing.avif",
    rating: 4.7,
    subs: ["Leaks", "Pipes", "Sanitary"],
  },
  {
    name: "Painting",
    img: "/painting.avif",
    rating: 4.6,
    subs: ["Interior", "Exterior", "Wall Art"],
  },
  {
    name: "Maintenance",
    img: "/carpentry.avif",
    rating: 4.4,
    subs: ["AC", "General", "Garden"],
  },
];

export default function CategoriesPage() {
  const { user } = useLoaderData<typeof clientLoader>();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");

  const filteredCategories = CATEGORY_DATA.filter((cat) =>
    cat.name.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header user={user} />

      {/* Hero Section */}
      <section className="bg-[#16423C] py-20 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-[#6A9C89]/10 skew-x-12 translate-x-20" />
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center md:text-left">
          <h1 className="text-4xl md:text-6xl font-black mb-6 tracking-tight">
            Explore Our <span className="text-[#6A9C89]">Categories</span>
          </h1>
          <p className="text-lg md:text-xl text-[#C4DAD2] max-w-2xl leading-relaxed">
            From deep cleaning to complex electrical work, find the specialized
            professionals you need to maintain and improve your home.
          </p>
        </div>
      </section>

      <main className="flex-grow max-w-7xl mx-auto px-4 py-12 w-full">
        {/* HEADER AND SEARCH BAR ROW */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <h2 className="text-2xl font-bold text-[#16423C] whitespace-nowrap">
            Available Categories
            <span className="ml-3 text-sm font-normal text-[#6A9C89] bg-[#E9EFEC] px-3 py-1 rounded-full">
              {filteredCategories.length}
            </span>
          </h2>

          <div className="relative w-full md:max-w-md">
            <Search
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6A9C89]"
              size={18}
            />
            <input
              type="text"
              placeholder="Search category name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white border border-[#C4DAD2] rounded-xl focus:ring-2 focus:ring-[#16423C] outline-none font-bold text-[#16423C] transition-all placeholder:text-[#6A9C89]/50 shadow-sm"
            />
          </div>
        </div>

        {/* Categories Grid */}
        {filteredCategories.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {filteredCategories.map((cat, i) => (
              <CategoryPageCard
                key={i}
                name={cat.name}
                img={cat.img}
                rating={cat.rating}
                subCategories={cat.subs}
                onClick={() => navigate(`/service?category=${cat.name}`)}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-[#E9EFEC] rounded-3xl border-2 border-dashed border-[#C4DAD2]">
            <p className="text-[#16423C] font-bold text-xl">
              No categories found matching "{searchQuery}"
            </p>
            <button
              onClick={() => setSearchQuery("")}
              className="mt-2 text-[#6A9C89] font-bold hover:underline"
            >
              Reset Search
            </button>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
