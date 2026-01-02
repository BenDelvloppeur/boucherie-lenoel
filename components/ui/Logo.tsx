import React from 'react';
import { Utensils } from 'lucide-react';

interface LogoProps {
  className?: string;
  light?: boolean;
}

export default function Logo({ className = "", light = false }: LogoProps) {
  const textColor = light ? "text-white" : "text-stone-900";
  const subTextColor = light ? "text-stone-400" : "text-stone-600";
  const iconColor = light ? "text-red-500" : "text-red-700";

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div className={`w-10 h-10 ${light ? 'bg-white/10' : 'bg-red-50'} rounded-full flex items-center justify-center border-2 ${light ? 'border-red-500/30' : 'border-red-100'}`}>
        <Utensils className={`w-6 h-6 ${iconColor}`} />
      </div>
      <div className="flex flex-col">
        <span className={`font-heading font-bold text-xl leading-none uppercase tracking-wide ${textColor}`}>
          Lenoël
        </span>
        <span className={`text-[0.65rem] uppercase tracking-[0.2em] font-medium ${subTextColor}`}>
          Boucherie • Traiteur
        </span>
      </div>
    </div>
  );
}

