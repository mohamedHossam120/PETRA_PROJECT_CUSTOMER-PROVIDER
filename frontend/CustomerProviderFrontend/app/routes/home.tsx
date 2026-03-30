import { Footer } from "../components/footer";
import {
  CategoryPageCard,
  ServiceCard,
  ProviderCard,
} from "../components/cards";
import {
  useLoaderData,
  type ClientLoaderFunctionArgs,
  useNavigate,
} from "react-router";
import { ChevronRight, X, AlertCircle } from "lucide-react";
import { Header } from "../components/header";
import { authProvider } from "../utils/auth";
import { useState } from "react";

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
const MOCK_SERVICES = [
  {
    id: 1,
    name: "Deep Kitchen Cleaning",
    provider: "Mohamed",
    category: "Cleaning",
    subCategory: "Deep Clean",
    price: 80,
    pricingType: "fixed",
    rating: 4.8,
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
  }, // No image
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

let providers = [
  { name: "mohamed", categories: ["cleaning", "plumbing", "mm"] },
  { name: "sayed", categories: ["home repair"] },
  { name: "ahmed", categories: ["cleaning"] },
];
export default function Home() {
  const { user } = useLoaderData<typeof clientLoader>();
  const [showProviderAlert, setShowProviderAlert] = useState(false);
  const navigate = useNavigate();

  const handleHeroAction = () => {
    if (!user) {
      // 1. Visitor -> Navigate to Login
      navigate("/login");
    } else if (user.role === "customer") {
      // 2. Customer -> Navigate to Services
      navigate("/service");
    } else if (user.role === "provider") {
      // 3. Provider -> Show Pop-up
      setShowProviderAlert(true);
    }
  };
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header user={user} />

      {showProviderAlert && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl p-8 max-w-sm w-full shadow-2xl border border-[#C4DAD2] text-center relative animate-in zoom-in-95 duration-200">
            <button
              onClick={() => setShowProviderAlert(false)}
              className="absolute top-4 right-4 text-[#6A9C89] hover:text-[#16423C]"
            >
              <X size={20} />
            </button>
            <div className="w-16 h-16 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <AlertCircle size={32} />
            </div>
            <h3 className="text-xl font-bold text-[#16423C] mb-2">
              Restricted Action
            </h3>
            <p className="text-[#6A9C89] font-medium mb-6">
              You have to log in as a customer first to book a service.
            </p>
            <button
              onClick={() => setShowProviderAlert(false)}
              className="w-full py-3 bg-[#16423C] text-white font-bold rounded-lg hover:bg-[#6A9C89] transition-colors"
            >
              Got it
            </button>
          </div>
        </div>
      )}

      {/* HERO SECTION */}
      <section className="relative h-[500px] w-full flex items-center overflow-hidden">
        <img
          src="/photo-1758272422155-d898efd14f81.avif"
          alt="Home Services Background"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#16423C] via-[#16423C]/70 to-transparent z-10" />

        <div className="relative z-20 max-w-7xl mx-auto px-4 w-full flex justify-start">
          <div className="max-w-xl text-left text-white animate-in fade-in slide-in-from-left-4 duration-700">
            <h2 className="text-5xl md:text-6xl font-bold mb-4 drop-shadow-lg">
              {user ? `Welcome back, ${user.name}` : "Home Services"}
            </h2>
            <p className="text-lg md:text-xl mb-8 opacity-95 leading-relaxed drop-shadow-md">
              Reliable home services that make your life easier — fast, safe,
              and done right.
            </p>
            <button
              onClick={handleHeroAction}
              className="bg-[#E9EFEC] text-[#16423C] hover:bg-white px-10 py-4 font-bold text-sm uppercase tracking-widest transition-all rounded shadow-xl"
            >
              Book Now
            </button>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="max-w-7xl mx-auto px-4 py-16 w-full">
        <div className="flex justify-between items-end mb-10">
          <h2 className="text-3xl font-bold text-[#16423C]">Categories</h2>
          <button
            onClick={() => navigate("/category")}
            className="flex items-center gap-1 text-[#16423C] font-bold text-sm hover:text-[#6A9C89] transition-colors group"
          >
            See All
            <ChevronRight
              size={18}
              className="transition-transform group-hover:translate-x-1"
            />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-12">
          {CATEGORY_DATA.map((cat, i) => (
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
      </section>

      {/* Services Section */}
      <section className="py-20 bg-[#E9EFEC] w-full">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-end mb-10">
            <h2 className="text-3xl font-bold text-[#16423C]">Services</h2>
            <button
              onClick={() => navigate("/service")}
              className="flex items-center gap-1 text-[#16423C] font-bold text-sm hover:text-[#6A9C89] transition-colors group"
            >
              See All
              <ChevronRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-12">
            {MOCK_SERVICES.map((service) => (
              <ServiceCard key={service.id} {...service} />
            ))}
          </div>
        </div>
      </section>

      {/* Our Providers Section */}

      <section className="max-w-7xl mx-auto px-4 py-20 w-full">
        <h2 className="text-2xl font-bold text-[#16423C] mb-12 text-center uppercase tracking-widest">
          Our Providers
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {providers.map((provider, i) => (
            <ProviderCard
              key={i}
              name={provider.name}
              categories={provider.categories}
              img={`/painting.avif`}
            />
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
