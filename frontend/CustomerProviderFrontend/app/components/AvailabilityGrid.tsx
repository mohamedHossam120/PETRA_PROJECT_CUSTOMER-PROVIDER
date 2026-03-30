import React from "react";
import { Plus, X } from "lucide-react";

interface AvailabilityGridProps {
  days: string[];
  availability: Record<string, string[]>;
  onDayClick: (day: string) => void;
  onRemoveSlot: (day: string, index: number) => void;
}

export const AvailabilityGrid = ({
  days,
  availability,
  onDayClick,
  onRemoveSlot,
}: AvailabilityGridProps) => (
  <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-3 animate-in fade-in">
    {days.map((day) => (
      <div key={day} className="flex flex-col gap-2">
        <button
          onClick={() => onDayClick(day)}
          className={`p-3 rounded-md border text-center transition-all ${
            availability[day]
              ? "bg-[#C4DAD2] border-[#6A9C89]"
              : "bg-[#E9EFEC] border-[#C4DAD2]"
          }`}
        >
          <p className="text-xs font-bold text-[#16423C]">{day}</p>
          <Plus size={12} className="mx-auto mt-1 text-[#6A9C89]" />
        </button>

        {availability[day]?.map((slot, idx) => (
          <div
            key={idx}
            className="flex items-center justify-between bg-white border border-[#C4DAD2] px-2 py-1 rounded text-[9px] font-bold text-[#16423C]"
          >
            <span>{slot}</span>
            <button
              onClick={() => onRemoveSlot(day, idx)}
              className="text-red-500 hover:text-red-700 ml-1"
            >
              <X size={10} />
            </button>
          </div>
        ))}
      </div>
    ))}
  </div>
);
