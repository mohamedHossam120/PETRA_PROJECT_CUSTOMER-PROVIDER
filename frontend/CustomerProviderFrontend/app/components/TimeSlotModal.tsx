import React from "react";
import { X, Plus, Trash2, Save } from "lucide-react";

interface TimeSlotModalProps {
  day: string;
  tempTime: { from: string; to: string };
  tempSlots: string[];
  slotError: string | null;
  onClose: () => void;
  onTimeChange: (type: "from" | "to", value: string) => void;
  onAddSlot: () => void;
  onRemoveTempSlot: (index: number) => void;
  onSave: () => void;
}

export const TimeSlotModal = ({
  day,
  tempTime,
  tempSlots,
  slotError,
  onClose,
  onTimeChange,
  onAddSlot,
  onRemoveTempSlot,
  onSave,
}: TimeSlotModalProps) => (
  <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
    <div
      className="absolute inset-0 bg-[#16423C]/40 backdrop-blur-sm"
      onClick={onClose}
    />
    <div className="relative bg-white rounded-xl shadow-2xl max-w-sm w-full p-6 space-y-5">
      <div className="flex justify-between items-center">
        <h3 className="font-bold text-[#16423C] text-lg">Schedule for {day}</h3>
        <button onClick={onClose}>
          <X size={20} />
        </button>
      </div>

      {slotError && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-2 rounded text-xs font-bold">
          {slotError}
        </div>
      )}

      <div className="grid grid-cols-2 gap-3">
        <input
          type="time"
          value={tempTime.from}
          onChange={(e) => onTimeChange("from", e.target.value)}
          className="p-2 bg-[#E9EFEC] rounded font-bold text-[#16423C]"
        />
        <input
          type="time"
          value={tempTime.to}
          onChange={(e) => onTimeChange("to", e.target.value)}
          className="p-2 bg-[#E9EFEC] rounded font-bold text-[#16423C]"
        />
      </div>

      <button
        onClick={onAddSlot}
        className="w-full py-2 border-2 border-dashed border-[#6A9C89] text-[#6A9C89] font-bold rounded-md hover:bg-[#E9EFEC] transition-colors flex items-center justify-center gap-2"
      >
        <Plus size={16} /> Add Slot to List
      </button>

      {tempSlots.length > 0 && (
        <div className="max-h-32 overflow-y-auto space-y-2 py-2 border-t border-[#E9EFEC]">
          {tempSlots.map((slot, i) => (
            <div
              key={i}
              className="flex justify-between items-center bg-[#F8FAf9] p-2 rounded border border-[#C4DAD2] text-xs font-bold text-[#16423C]"
            >
              <span>{slot}</span>
              <button
                onClick={() => onRemoveTempSlot(i)}
                className="text-red-500"
              >
                <Trash2 size={12} />
              </button>
            </div>
          ))}
        </div>
      )}

      <button
        onClick={onSave}
        disabled={tempSlots.length === 0}
        className="w-full bg-[#16423C] text-white py-3 rounded-md font-bold flex items-center justify-center gap-2 disabled:opacity-50"
      >
        <Save size={18} /> Save All Slots
      </button>
    </div>
  </div>
);
