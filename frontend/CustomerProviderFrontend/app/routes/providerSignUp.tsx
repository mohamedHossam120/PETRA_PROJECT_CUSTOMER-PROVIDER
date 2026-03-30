import React, { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router";
import { AvailabilityGrid } from "~/components/AvailabilityGrid";
import { TimeSlotModal } from "~/components/TimeSlotModal";
import { authProvider } from "~/utils/auth";
import {
  ArrowLeft,
  ArrowRight,
  Trash2,
  CheckCircle2,
  Clock,
  X,
  Plus,
} from "lucide-react";

// Mock Data for Cities (تقدر تخليها API برضه لو تحب)
const CITIES = ["Cairo", "Alexandria", "Giza", "Assiut", "Luxor", "Aswan", "Mansoura", "Tanta", "Port Said", "Suez"];

export default function ProviderSignUp() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [showApprovalModal, setShowApprovalModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // --- API Data States ---
  const [categories, setCategories] = useState<any[]>([]);
  const [subCategories, setSubCategories] = useState<any[]>([]);
  const [availableServices, setAvailableServices] = useState<any[]>([]);

  // Refs for hidden file inputs
  const profileInputRef = useRef<HTMLInputElement>(null);
  const serviceImageRef = useRef<HTMLInputElement>(null);

  // Stage 1 State
  const [basicInfo, setBasicInfo] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
    phone: "",
    serviceAreas: [] as string[],
    address: "",
    img: "",
  });

  // Validation State
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});
  const [profileFileName, setProfileFileName] = useState("");

  // Stage 2 Service Form State
  const [currentService, setCurrentService] = useState({
    category: "",
    subCategory: "",
    serviceName: "", // Here we store the Service ID from API
    priceType: "Fixed",
    price: "",
    description: "",
  });
  const [serviceFileName, setServiceFileName] = useState("");

  const [servicesList, setServicesList] = useState<any[]>([]);
  const [isAlwaysAvailable, setIsAlwaysAvailable] = useState(true);
  const [selectedDay, setSelectedDay] = useState<string | null>(null);
  const [availability, setAvailability] = useState<Record<string, string[]>>({});
  const [tempTime, setTempTime] = useState({ from: "09:00", to: "17:00" });
  const [tempSlots, setTempSlots] = useState<string[]>([]);
  const [slotError, setSlotError] = useState<string | null>(null);
  const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

  // --- API Fetching Logic ---

  // 1. Fetch Categories on Mount
  useEffect(() => {
    fetch("http://localhost:5000/api/categories/all")
      .then((res) => res.json())
      .then((data) => setCategories(data))
      .catch((err) => console.error("Error fetching categories:", err));
  }, []);

  // 2. Handle Category Change & Fetch Subs
  const handleCategoryChange = async (catId: string) => {
    setCurrentService({ ...currentService, category: catId, subCategory: "", serviceName: "" });
    setSubCategories([]); // تفريغ القائمة القديمة
    setAvailableServices([]);
    
    if (catId) {
      try {
        const res = await fetch(`http://localhost:5000/api/subcategories/category/${catId}`);
        const data = await res.json();
        
        // التأكد أن البيانات مصفوفة قبل التحديث
        if (Array.isArray(data)) {
          setSubCategories(data);
        } else if (data.subCategories && Array.isArray(data.subCategories)) {
          // لو الـ API بيرجع object جواه مصفوفة (مثلاً { subCategories: [...] })
          setSubCategories(data.subCategories);
        } else {
          console.error("Data received is not an array:", data);
          setSubCategories([]); 
        }
      } catch (err) {
        console.error("Error fetching subs:", err);
        setSubCategories([]);
      }
    }
  };

  // 3. Handle SubCategory Change & Fetch Services
  const handleSubCategoryChange = async (subId: string) => {
    setCurrentService({ ...currentService, subCategory: subId, serviceName: "" });
    setAvailableServices([]);
    if (subId) {
      try {
        const res = await fetch(`http://localhost:5000/api/services/sub/${subId}`);
        const data = await res.json();
        setAvailableServices(data);
      } catch (err) {
        console.error("Error fetching services:", err);
      }
    }
  };

  const timeToMinutes = (time: string) => {
    const [hours, minutes] = time.split(":").map(Number);
    return hours * 60 + minutes;
  };

  // Validation Logic
  const validateBasicInfo = () => {
    const errors: Record<string, string> = {};
    if (basicInfo.email && !basicInfo.email.includes("@")) {
      errors.email = "Email must contain '@'";
    }
    const phoneRegex = /^0\d{10}$/;
    if (basicInfo.phone && !phoneRegex.test(basicInfo.phone)) {
      errors.phone = "Phone must be 11 digits starting with 0";
    }
    if (basicInfo.password && basicInfo.password.length < 6) {
      errors.password = "Password must be at least 6 characters";
    }
    if (basicInfo.confirmPassword && basicInfo.confirmPassword !== basicInfo.password) {
      errors.confirmPassword = "Passwords do not match";
    }
    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const validateAndAddSlot = () => {
    setSlotError(null);
    const start = timeToMinutes(tempTime.from);
    const end = timeToMinutes(tempTime.to);
    if (start >= end) {
      setSlotError("Ending time must be later than starting time.");
      return;
    }
    const hasOverlap = tempSlots.some((slot) => {
      const [sStr, eStr] = slot.split(" - ");
      const s = timeToMinutes(sStr);
      const e = timeToMinutes(eStr);
      return start < e && end > s;
    });
    if (hasOverlap) {
      setSlotError("This time slot overlaps with an existing one.");
      return;
    }
    setTempSlots([...tempSlots, `${tempTime.from} - ${tempTime.to}`]);
  };

  const handleAddService = () => {
    if (!currentService.serviceName || !currentService.price) return;

    // Get the actual service object to display its name in the list
    const selectedServiceObj = availableServices.find(s => s.id === currentService.serviceName || s._id === currentService.serviceName);

    const newServiceData = {
      ...currentService,
      displayName: selectedServiceObj?.name || "Service", 
      imageName: serviceFileName,
      schedule: isAlwaysAvailable ? "Always Available" : availability,
      companyCommission: "10%",
    };

    setServicesList([...servicesList, newServiceData]);
    setCurrentService({
      category: "",
      subCategory: "",
      serviceName: "",
      priceType: "Fixed",
      price: "",
      description: "",
    });
    setServiceFileName("");
    setIsAlwaysAvailable(true);
    setAvailability({});
  };

  const handleSaveAvailability = () => {
    if (selectedDay && tempSlots.length > 0) {
      setAvailability({
        ...availability,
        [selectedDay]: [...(availability[selectedDay] || []), ...tempSlots],
      });
      setTempSlots([]);
      setSelectedDay(null);
    }
  };

  const removeSlot = (day: string, slotIndex: number) => {
    const updatedDaySlots = availability[day].filter((_, i) => i !== slotIndex);
    const newAvailability = { ...availability };
    if (updatedDaySlots.length === 0) {
      delete newAvailability[day];
    } else {
      newAvailability[day] = updatedDaySlots;
    }
    setAvailability(newAvailability);
  };

  const handleFinalSubmit = async (isSkipping: boolean) => {
    const isFieldsValid = validateBasicInfo();
    if (!isFieldsValid) {
      setStep(1);
      return;
    }

    if (!isSkipping && servicesList.length === 0) {
        alert("Please add at least one service to complete registration.");
        return;
    }

    const payload = {
      firstName: basicInfo.firstName,
      lastName: basicInfo.lastName,
      email: basicInfo.email,
      password: basicInfo.password,
      phone: basicInfo.phone,
      address: basicInfo.address,
      serviceAreas: basicInfo.serviceAreas,
      profileImg: profileFileName,
      // Mapping services to the format backend expects (serviceId instead of names)
      services: servicesList.map(s => ({
        serviceId: s.serviceName, 
        price: s.price,
        priceType: s.priceType,
        description: s.description,
        availability: s.schedule
      })),
      status: "pending"
    };

    try {
      setIsLoading(true);
      const response = await fetch("http://localhost:5000/api/users/register/provider", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (response.ok) {
        setShowApprovalModal(true);
      } else {
        const errData = await response.json();
        alert(errData.message || "Registration failed");
      }
    } catch (error) {
      console.error("Submit error:", error);
      alert("Server connection error");
    } finally {
      setIsLoading(false);
    }
  };

  const handleCloseModal = async () => {
    setShowApprovalModal(false);
    await authProvider.logout();
    navigate("/");
  };

  const handleAddCity = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const city = e.target.value;
    if (city && !basicInfo.serviceAreas.includes(city)) {
      setBasicInfo({
        ...basicInfo,
        serviceAreas: [...basicInfo.serviceAreas, city],
      });
    }
    e.target.value = "";
  };

  const removeCity = (cityToRemove: string) => {
    setBasicInfo({
      ...basicInfo,
      serviceAreas: basicInfo.serviceAreas.filter((c) => c !== cityToRemove),
    });
  };

  const basicTextFields = [
    { label: "First Name *", key: "firstName" },
    { label: "Last Name *", key: "lastName" },
    { label: "Email *", key: "email" },
    { label: "Phone Number *", key: "phone" },
    { label: "Password *", key: "password" },
    { label: "Confirm Password *", key: "confirmPassword" },
    { label: "Address", key: "address" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#E9EFEC] via-[#C4DAD2] to-[#E9EFEC] flex flex-col items-center justify-center p-4 py-12">
      <div className="relative w-full max-w-4xl flex items-center justify-center mb-8 text-[#16423C]">
        <h1 className="text-4xl font-bold">Provider Sign Up</h1>
      </div>

      <div className="max-w-4xl w-full bg-white rounded-xl shadow-2xl border border-[#C4DAD2] overflow-hidden">
        {/* Tabs */}
        <div className="flex border-b border-[#C4DAD2]">
          <button
            className={`flex-1 py-4 font-bold transition-all ${step === 1 ? "bg-[#16423C] text-white" : "bg-[#E9EFEC] text-[#16423C]"}`}
            onClick={() => setStep(1)}
          >
            Basic Provider Information
          </button>
          <button
            className={`flex-1 py-4 font-bold transition-all ${step === 2 ? "bg-[#16423C] text-white" : "bg-[#E9EFEC] text-[#16423C]"}`}
            onClick={() => setStep(2)}
          >
            Services Information
          </button>
        </div>

        <div className="p-8 md:p-12">
          {step === 1 ? (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                {basicTextFields.map((field) => (
                  <div key={field.key} className="space-y-2">
                    <label className="text-sm font-bold text-[#16423C]">{field.label}</label>
                    <input
                      type={field.key.toLowerCase().includes("password") ? "password" : "text"}
                      value={(basicInfo as any)[field.key]}
                      onChange={(e) => {
                        setBasicInfo({ ...basicInfo, [field.key]: e.target.value });
                        if (validationErrors[field.key]) {
                          setValidationErrors({ ...validationErrors, [field.key]: "" });
                        }
                      }}
                      className={`w-full px-4 py-3 rounded-md border bg-[#E9EFEC] outline-none transition-all ${
                        validationErrors[field.key] ? "border-red-500 ring-1 ring-red-500" : "border-[#C4DAD2] focus:border-[#16423C]"
                      }`}
                    />
                    {validationErrors[field.key] && (
                      <p className="text-xs text-red-600 font-medium">{validationErrors[field.key]}</p>
                    )}
                  </div>
                ))}

                <div className="space-y-2 col-span-1 md:col-span-2">
                  <label className="text-sm font-bold text-[#16423C]">Service Areas *</label>
                  <select
                    onChange={handleAddCity}
                    className="w-full px-4 py-3 rounded-md border border-[#C4DAD2] bg-[#E9EFEC] outline-none focus:border-[#16423C]"
                  >
                    <option value="">Select a city to add...</option>
                    {CITIES.filter((c) => !basicInfo.serviceAreas.includes(c)).map((city) => (
                      <option key={city} value={city}>{city}</option>
                    ))}
                  </select>
                  {basicInfo.serviceAreas.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-3 p-3 bg-[#E9EFEC]/50 rounded-md border border-[#C4DAD2]/50">
                      {basicInfo.serviceAreas.map((city) => (
                        <span key={city} className="bg-[#16423C] text-white px-3 py-1.5 rounded-full text-sm font-medium flex items-center gap-2">
                          {city}
                          <button type="button" onClick={() => removeCity(city)} className="hover:text-red-400">
                            <X size={14} />
                          </button>
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-[#16423C]">Profile Image</label>
                  <div className="flex gap-2">
                    <input
                      type="file"
                      ref={profileInputRef}
                      className="hidden"
                      onChange={(e) => setProfileFileName(e.target.files?.[0]?.name || "")}
                    />
                    <input
                      disabled
                      value={profileFileName}
                      placeholder="Choose Image"
                      className="flex-1 px-4 py-3 rounded-md border border-[#C4DAD2] bg-[#E9EFEC]"
                    />
                    <button
                      type="button"
                      onClick={() => profileInputRef.current?.click()}
                      className="bg-[#C4DAD2] px-6 py-2 rounded-md text-[#16423C] font-bold hover:bg-[#6A9C89] transition-all"
                    >
                      Browse
                    </button>
                  </div>
                </div>
              </div>
              <div className="flex justify-end pt-4">
                <button
                  onClick={() => setStep(2)}
                  className="bg-[#16423C] text-white px-12 py-3 rounded-md font-bold flex items-center gap-2 hover:bg-[#6A9C89] transition-all"
                >
                  Next <ArrowRight size={20} />
                </button>
              </div>
            </div>
          ) : (
            /* Step 2 Content */
            <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-[#16423C]">Category *</label>
                  <select
                    value={currentService.category}
                    onChange={(e) => handleCategoryChange(e.target.value)}
                    className="w-full px-4 py-3 rounded-md border border-[#C4DAD2] bg-[#E9EFEC] outline-none"
                  >
                    <option value="">Select Category</option>
                    {categories.map((cat: any) => (
                      <option key={cat.id || cat._id} value={cat.id || cat._id}>{cat.name}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-[#16423C]">Sub category *</label>
                  <select
                    disabled={!currentService.category}
                    value={currentService.subCategory}
                    onChange={(e) => handleSubCategoryChange(e.target.value)}
                    className={`w-full px-4 py-3 rounded-md border border-[#C4DAD2] bg-[#E9EFEC] outline-none ${!currentService.category && "opacity-50 cursor-not-allowed"}`}
                  >
                    <option value="">Select Sub category</option>
                    {subCategories.map((sub: any) => (
                      <option key={sub.id || sub._id} value={sub.id || sub._id}>{sub.name}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-[#16423C]">Service *</label>
                  <select
                    disabled={!currentService.subCategory}
                    value={currentService.serviceName}
                    onChange={(e) => setCurrentService({ ...currentService, serviceName: e.target.value })}
                    className={`w-full px-4 py-3 rounded-md border border-[#C4DAD2] bg-[#E9EFEC] outline-none ${!currentService.subCategory && "opacity-50 cursor-not-allowed"}`}
                  >
                    <option value="">Select Service</option>
                    {availableServices.map((serv: any) => (
                      <option key={serv.id || serv._id} value={serv.id || serv._id}>{serv.name}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-[#16423C]">Company Commission</label>
                  <input disabled value="10%" className="w-full px-4 py-3 rounded-md border border-[#C4DAD2] bg-[#E9EFEC] opacity-60" />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-[#16423C]">Price Type *</label>
                  <select
                    value={currentService.priceType}
                    onChange={(e) => setCurrentService({ ...currentService, priceType: e.target.value })}
                    className="w-full px-4 py-3 rounded-md border border-[#C4DAD2] bg-[#E9EFEC] outline-none"
                  >
                    <option>Fixed</option>
                    <option>Hourly</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-[#16423C]">Price *</label>
                  <input
                    type="number"
                    value={currentService.price}
                    onChange={(e) => setCurrentService({ ...currentService, price: e.target.value })}
                    className="w-full px-4 py-3 rounded-md border border-[#C4DAD2] bg-[#E9EFEC] outline-none"
                    placeholder="Enter Price"
                  />
                </div>

                <div className="space-y-2 col-span-1 md:col-span-2">
                  <label className="text-sm font-bold text-[#16423C]">Description *</label>
                  <textarea
                    value={currentService.description}
                    onChange={(e) => setCurrentService({ ...currentService, description: e.target.value })}
                    className="w-full h-24 px-4 py-3 rounded-md border border-[#C4DAD2] bg-[#E9EFEC] outline-none resize-none focus:border-[#16423C]"
                    placeholder="Tell us about this specific service..."
                  />
                </div>
              </div>

              <div className="space-y-6">
                <div className="flex items-center gap-3 bg-[#E9EFEC]/50 p-4 rounded-lg border border-[#C4DAD2]/30">
                  <div
                    onClick={() => setIsAlwaysAvailable(!isAlwaysAvailable)}
                    className={`w-12 h-6 flex items-center rounded-full p-1 cursor-pointer transition-all duration-300 ${isAlwaysAvailable ? "bg-[#16423C]" : "bg-[#6A9C89]"}`}
                  >
                    <div className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-300 ${isAlwaysAvailable ? "translate-x-6" : "translate-x-0"}`} />
                  </div>
                  <span className="text-sm font-bold text-[#16423C]">
                    {isAlwaysAvailable ? "Always Available (24/7)" : "Set Specific Schedule"}
                  </span>
                </div>
                {!isAlwaysAvailable && (
                  <AvailabilityGrid days={days} availability={availability} onDayClick={setSelectedDay} onRemoveSlot={removeSlot} />
                )}
              </div>

              <div className="flex justify-end pt-4">
                <button
                  onClick={handleAddService}
                  className="bg-[#16423C] text-white px-10 py-2 rounded-md font-bold flex items-center gap-2 hover:bg-[#6A9C89] transition-all"
                >
                  Add Service <Plus size={16} />
                </button>
              </div>

              {/* Added Services List */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                {servicesList.map((s, i) => (
                  <div key={i} className="bg-[#E9EFEC] p-4 rounded-lg border border-[#C4DAD2] flex justify-between items-start animate-in zoom-in duration-300">
                    <div className="text-xs text-[#16423C] space-y-1">
                      <p><strong>Service:</strong> {s.displayName}</p>
                      <p><strong>Price:</strong> {s.price} LE ({s.priceType})</p>
                      <p><strong>Commission:</strong> {s.companyCommission}</p>
                    </div>
                    <button onClick={() => setServicesList(servicesList.filter((_, idx) => idx !== i))} className="text-red-700 hover:text-red-500 transition-colors">
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>

              <div className="flex justify-end gap-4 border-t border-[#C4DAD2] pt-8">
                <button
                  onClick={() => handleFinalSubmit(true)}
                  className="px-8 py-3 rounded-md font-bold text-[#16423C] border border-[#16423C] hover:bg-[#E9EFEC] transition-all"
                >
                  Skip for Later
                </button>
                <button
                  disabled={isLoading}
                  onClick={() => handleFinalSubmit(false)}
                  className="bg-[#16423C] text-white px-12 py-3 rounded-md font-bold flex items-center gap-2 hover:bg-[#6A9C89] transition-all disabled:opacity-50"
                >
                  {isLoading ? "Signing Up..." : "Sign Up"} <CheckCircle2 size={20} />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="bg-[#E9EFEC] p-6 border-t border-[#C4DAD2] text-center space-y-2">
          <p className="text-[#16423C] font-medium text-sm">
            Already Have Account? <Link to="/login" className="font-bold hover:underline">Sign In</Link>
          </p>
          <p className="text-[#16423C] font-medium flex items-center justify-center gap-2 text-sm">
            Want to Sign Up as Customer?
            <Link to="/customer/signup" className="font-bold hover:underline flex items-center gap-1">
              Click here <ArrowRight size={16} />
            </Link>
          </p>
        </div>
      </div>

      {/* Modals */}
      {selectedDay && (
        <TimeSlotModal
          day={selectedDay}
          tempTime={tempTime}
          tempSlots={tempSlots}
          slotError={slotError}
          onClose={() => { setSelectedDay(null); setTempSlots([]); }}
          onTimeChange={(type, val) => { setTempTime({ ...tempTime, [type]: val }); setSlotError(null); }}
          onAddSlot={validateAndAddSlot}
          onRemoveTempSlot={(idx) => setTempSlots(tempSlots.filter((_, i) => i !== idx))}
          onSave={handleSaveAvailability}
        />
      )}

      {showApprovalModal && (
        <div className="fixed inset-0 z-[300] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl text-center animate-in zoom-in-95 duration-300">
            <div className="w-20 h-20 bg-[#E9EFEC] text-[#6A9C89] rounded-full flex items-center justify-center mx-auto mb-6">
              <Clock size={40} />
            </div>
            <h3 className="text-2xl font-bold text-[#16423C] mb-3">Application Received!</h3>
            <p className="text-[#6A9C89] font-medium mb-8 leading-relaxed">
              Thank you for joining us. Your professional profile is now being reviewed. We will notify you once approved.
            </p>
            <button
              onClick={handleCloseModal}
              className="w-full py-4 bg-[#16423C] text-white font-bold rounded-xl hover:bg-[#6A9C89] transition-all shadow-lg"
            >
              Ok
            </button>
          </div>
        </div>
      )}
    </div>
  );
}