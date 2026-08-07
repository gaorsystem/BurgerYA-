import React, { useState } from 'react';
import { Store, Bike, UtensilsCrossed, ChevronRight, MapPin } from 'lucide-react';
import { OrderMode, BusinessConfig } from '../types';

interface WelcomeModalProps {
  config: BusinessConfig;
  onSelectMode: (mode: OrderMode, tableNumber?: string) => void;
}

export const WelcomeModal: React.FC<WelcomeModalProps> = ({
  config,
  onSelectMode,
}) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
      <div className="w-full max-w-md bg-[#141414] border border-white/15 rounded-3xl p-6 sm:p-8 text-white shadow-2xl text-center relative overflow-hidden animate-scaleIn">
        {/* Subtle decorative glow */}
        <div className="absolute -top-24 -left-24 w-48 h-48 bg-[#FF4E00]/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-[#FF4E00]/15 rounded-full blur-3xl pointer-events-none" />

        {/* Business Logo & Header */}
        <div className="flex flex-col items-center mb-6">
          <div className="w-20 h-20 bg-[#FF4E00] border border-white/20 rounded-2xl flex items-center justify-center mb-4 shadow-[0_0_25px_rgba(255,78,0,0.5)] text-white">
            <UtensilsCrossed className="w-10 h-10" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-1">
            {config.name}
          </h1>
          <p className="text-xs sm:text-sm text-zinc-400 font-medium">
            {config.subtitle}
          </p>
        </div>

        <p className="text-zinc-300 text-sm sm:text-base font-medium mb-8">
          ¿Cómo deseas explorar nuestra carta hoy?
        </p>

        <div className="space-y-4">
          {/* Option 1: En el Local (Carta Digital Interactiva) */}
          <button
            onClick={() => onSelectMode('local')}
            className="w-full bg-white/5 hover:bg-white/10 border border-white/15 hover:border-[#FF4E00] p-4 sm:p-5 rounded-2xl flex items-center justify-between transition-all duration-200 shadow-md group cursor-pointer text-left"
          >
            <div className="flex items-center gap-4 flex-1 min-w-0">
              <div className="w-12 h-12 rounded-xl bg-[#FF4E00]/20 border border-[#FF4E00]/30 flex items-center justify-center text-[#FF4E00] group-hover:scale-105 transition-transform shrink-0">
                <Store className="w-6 h-6" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-base sm:text-lg text-white truncate">
                  Comer en el local
                </h3>
                <p className="text-xs sm:text-sm text-zinc-400 break-words leading-tight mt-0.5">
                  Ver carta digital interactiva con precios y detalles
                </p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-zinc-400 group-hover:text-[#FF4E00] group-hover:translate-x-1 transition-all shrink-0" />
          </button>

          {/* Option 2: Delivery / Recojo */}
          <button
            onClick={() => onSelectMode('delivery')}
            className="w-full bg-[#FF4E00] hover:bg-[#e04400] text-white p-4 sm:p-5 rounded-2xl flex items-center justify-between transition-all duration-200 shadow-[0_0_20px_rgba(255,78,0,0.3)] group cursor-pointer text-left border border-white/20"
          >
            <div className="flex items-center gap-4 flex-1 min-w-0">
              <div className="w-12 h-12 rounded-xl bg-black/30 flex items-center justify-center text-white group-hover:scale-105 transition-transform shrink-0">
                <Bike className="w-6 h-6" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-base sm:text-lg text-white truncate">
                  Delivery / Recojo
                </h3>
                <p className="text-xs sm:text-sm text-white/80 break-words leading-tight mt-0.5">
                  Haz tu pedido directo para llevar por WhatsApp
                </p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-white/80 group-hover:translate-x-1 transition-transform shrink-0" />
          </button>
        </div>

        <div className="mt-8 pt-4 border-t border-white/10 text-xs text-zinc-500 flex items-center justify-between">
          <span>{config.address}</span>
          <span>{config.schedule}</span>
        </div>
      </div>
    </div>
  );
};
