"use client";

import { Mail } from "lucide-react";
import { brand } from "@/lib/brand";

export default function EmailButton() {
  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(brand.email)}&su=${encodeURIComponent("New project inquiry")}`, "_blank");
  };

  return (
    <button
      onClick={handleClick}
      className="w-full lg:w-auto px-8 py-4 min-h-[44px] rounded-2xl bg-gradient-to-r from-red-600 via-red-500 to-red-700 hover:from-red-500 hover:to-red-600 text-white font-bold text-sm shadow-[0_0_25px_rgba(239,68,68,0.4)] transition-all flex items-center justify-center gap-3 shrink-0 border border-red-400/40 cursor-pointer"
    >
      <Mail className="w-5 h-5 shrink-0" />
      <span>Email {brand.name}</span>
    </button>
  );
}
