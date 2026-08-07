import React, { useState } from 'react';
import { 
  ShoppingBag, 
  Search, 
  X, 
  Store, 
  Bike, 
  Bell, 
  QrCode, 
  Settings, 
  ArrowLeft,
  UtensilsCrossed 
} from 'lucide-react';
import { OrderMode, BusinessConfig } from '../types';

interface HeaderProps {
  config: BusinessConfig;
  orderMode: OrderMode;
  tableNumber?: string;
  cartCount: number;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onOpenWelcome: () => void;
  onOpenCart: () => void;
  onOpenCallWaiter: () => void;
  onOpenQrModal: () => void;
  onOpenSettings: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  config,
  orderMode,
  tableNumber,
  cartCount,
  searchQuery,
  onSearchChange,
  onOpenWelcome,
  onOpenCart,
  onOpenCallWaiter,
  onOpenQrModal,
  onOpenSettings,
}) => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#0F0F0F]/90 backdrop-blur-md border-b border-white/10 text-white transition-all shadow-2xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3">
        <div className="flex items-center justify-between gap-2 sm:gap-4">
          
          {/* Left: Mode toggle / Back button & Brand */}
          <div className="flex items-center gap-2.5">
            <button
              onClick={onOpenWelcome}
              title="Cambiar modo de consumo"
              className="p-2 bg-white/5 hover:bg-white/10 rounded-xl text-zinc-300 hover:text-white transition-colors cursor-pointer border border-white/10 flex items-center gap-1.5 text-xs font-semibold"
            >
              <ArrowLeft className="w-4 h-4 text-[#FF4E00]" />
              <span className="hidden sm:inline">Cambiar</span>
            </button>

            {/* Brand details */}
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 bg-[#FF4E00] rounded-xl flex items-center justify-center text-white shadow-[0_0_15px_rgba(255,78,0,0.5)]">
                <UtensilsCrossed className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="font-bold text-base sm:text-xl tracking-tight text-white leading-tight">
                    {config.name}
                  </h1>
                  
                  {/* Mode Badge */}
                  <span 
                    onClick={onOpenWelcome}
                    className="cursor-pointer inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#FF4E00]/15 text-[#FF4E00] border border-[#FF4E00]/30 hover:bg-[#FF4E00]/25 transition-colors"
                  >
                    {orderMode === 'local' ? (
                      <>
                        <Store className="w-3.5 h-3.5" />
                        <span>Comer en local</span>
                      </>
                    ) : (
                      <>
                        <Bike className="w-3.5 h-3.5" />
                        <span>Delivery</span>
                      </>
                    )}
                  </span>
                </div>
                <p className="text-[11px] text-zinc-400 font-normal hidden sm:block">
                  {config.subtitle}
                </p>
              </div>
            </div>
          </div>

          {/* Right: Actions (Search, QR, Settings, Cart in delivery mode) */}
          <div className="flex items-center gap-2">
            
            {/* Search Toggle */}
            {isSearchOpen ? (
              <div className="relative flex items-center animate-fadeIn">
                <input
                  type="text"
                  placeholder="Buscar..."
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  autoFocus
                  className="w-36 sm:w-60 bg-zinc-900 border border-white/20 text-white text-xs sm:text-sm rounded-xl py-1.5 pl-3 pr-8 focus:outline-none focus:border-[#FF4E00] placeholder-zinc-500"
                />
                <button
                  onClick={() => {
                    setIsSearchOpen(false);
                    onSearchChange('');
                  }}
                  className="absolute right-2 text-zinc-400 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => setIsSearchOpen(true)}
                title="Buscar producto"
                className="p-2 bg-white/5 hover:bg-white/10 rounded-xl text-zinc-300 transition-colors cursor-pointer border border-white/10"
              >
                <Search className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            )}

            {/* QR Code Generator */}
            <button
              onClick={onOpenQrModal}
              title="Generar QR para mesas"
              className="p-2 bg-white/5 hover:bg-white/10 rounded-xl text-zinc-300 transition-colors cursor-pointer border border-white/10 hidden sm:block"
            >
              <QrCode className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            {/* Settings */}
            <button
              onClick={onOpenSettings}
              title="Configurar negocio"
              className="p-2 bg-white/5 hover:bg-white/10 rounded-xl text-zinc-300 transition-colors cursor-pointer border border-white/10 hidden sm:block"
            >
              <Settings className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            {/* Shopping Cart Trigger (only in delivery mode) */}
            {orderMode === 'delivery' ? (
              <button
                onClick={onOpenCart}
                className="relative p-2.5 bg-[#FF4E00] hover:bg-[#e04400] text-white rounded-xl transition-transform active:scale-95 cursor-pointer shadow-[0_0_20px_rgba(255,78,0,0.4)] border border-white/20 flex items-center gap-2 font-bold"
              >
                <ShoppingBag className="w-5 h-5" />
                <span className="font-extrabold text-xs sm:text-sm hidden xs:inline">Mi Pedido</span>
                {cartCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 bg-white text-[#FF4E00] font-black text-xs w-5 h-5 rounded-full flex items-center justify-center border-2 border-[#0F0F0F] shadow-lg animate-bounce">
                    {cartCount}
                  </span>
                )}
              </button>
            ) : (
              <button
                onClick={onOpenWelcome}
                className="p-2.5 bg-white/5 hover:bg-white/10 text-zinc-300 hover:text-white rounded-xl transition-all cursor-pointer border border-white/10 flex items-center gap-2 font-semibold text-xs sm:text-sm"
              >
                <Bike className="w-4 h-4 text-[#FF4E00]" />
                <span className="hidden xs:inline">Pedir Delivery</span>
              </button>
            )}

          </div>
        </div>
      </div>
    </header>
  );
};
