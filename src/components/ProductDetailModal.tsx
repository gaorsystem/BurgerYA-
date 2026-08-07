import React, { useState } from 'react';
import { 
  X, 
  Plus, 
  Minus, 
  Check, 
  ShoppingBag, 
  Clock, 
  Utensils, 
  Flame, 
  Info,
  Sparkles
} from 'lucide-react';
import { 
  Product, 
  OrderMode, 
  SauceOption, 
  ExtraOption 
} from '../types';
import { AVAILABLE_SAUCES, AVAILABLE_EXTRAS } from '../data/products';

interface ProductDetailModalProps {
  product: Product | null;
  currency: string;
  orderMode: OrderMode;
  tableNumber?: string;
  onClose: () => void;
  onAddToCart: (
    product: Product,
    quantity: number,
    selectedSauces: string[],
    selectedExtras: ExtraOption[],
    notes: string,
    unitTotalPrice: number
  ) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  currency,
  orderMode,
  tableNumber,
  onClose,
  onAddToCart,
}) => {
  if (!product) return null;

  // Selected state
  const [quantity, setQuantity] = useState(1);
  const [selectedSauces, setSelectedSauces] = useState<string[]>([
    'Mayonesa de la casa',
    'Kétchup tradicional',
    'Ají de la casa (Poderoso)',
  ]);
  const [selectedExtras, setSelectedExtras] = useState<ExtraOption[]>([]);
  const [notes, setNotes] = useState('');

  // Calculate unit price with extras
  const extrasTotal = selectedExtras.reduce((sum, ext) => sum + ext.price, 0);
  const unitTotalPrice = product.price + extrasTotal;
  const grandTotal = unitTotalPrice * quantity;

  const toggleSauce = (sauceName: string) => {
    if (selectedSauces.includes(sauceName)) {
      setSelectedSauces(selectedSauces.filter((s) => s !== sauceName));
    } else {
      setSelectedSauces([...selectedSauces, sauceName]);
    }
  };

  const toggleExtra = (extra: ExtraOption) => {
    const exists = selectedExtras.some((e) => e.id === extra.id);
    if (exists) {
      setSelectedExtras(selectedExtras.filter((e) => e.id !== extra.id));
    } else {
      setSelectedExtras([...selectedExtras, extra]);
    }
  };

  const handleAdd = () => {
    onAddToCart(
      product,
      quantity,
      selectedSauces,
      selectedExtras,
      notes,
      unitTotalPrice
    );
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-lg bg-[#141414] border border-white/15 rounded-3xl overflow-hidden text-white shadow-2xl max-h-[90vh] flex flex-col animate-scaleIn">
        
        {/* Header Image */}
        <div className="relative h-56 sm:h-64 w-full shrink-0">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-[#141414]/40 to-transparent" />

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-3 right-3 p-2 bg-black/70 hover:bg-black text-white rounded-full transition-colors cursor-pointer backdrop-blur-md z-10 border border-white/10"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Time Badge */}
          {product.preparationTime && (
            <div className="absolute bottom-3 left-4 flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/70 backdrop-blur-md text-xs font-semibold text-zinc-300 border border-white/10">
              <Clock className="w-3.5 h-3.5 text-[#FF4E00]" />
              <span>Prep: {product.preparationTime}</span>
            </div>
          )}
        </div>

        {/* Scrollable Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-6 custom-scrollbar flex-1">
          {/* Title & Price */}
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="text-xs uppercase tracking-wider font-extrabold text-[#FF4E00] mb-1 block">
                {product.category}
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-white">
                {product.name}
              </h2>
            </div>
            <div className="text-right shrink-0">
              <span className="text-2xl sm:text-3xl font-black text-[#FF4E00]">
                {currency} {product.price.toFixed(2)}
              </span>
            </div>
          </div>

          <p className="text-sm sm:text-base text-zinc-300 leading-relaxed bg-white/5 p-3.5 rounded-2xl border border-white/10">
            {product.description}
          </p>

          {/* Sauces & Cremas (Included Gratis) */}
          {product.allowSauces && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-base text-white flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#FF4E00]" />
                  <span>{orderMode === 'delivery' ? 'Elige tus Cremas & Salsas' : 'Cremas & Salsas Disponibles'}</span>
                </h3>
                <span className="text-xs text-[#FF4E00] font-bold bg-[#FF4E00]/15 px-2.5 py-0.5 rounded-full border border-[#FF4E00]/30">
                  Incluidas
                </span>
              </div>

              {orderMode === 'delivery' ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {AVAILABLE_SAUCES.map((sauce) => {
                    const isChecked = selectedSauces.includes(sauce.name);
                    return (
                      <button
                        key={sauce.id}
                        type="button"
                        onClick={() => toggleSauce(sauce.name)}
                        className={`p-2.5 rounded-xl text-xs sm:text-sm font-medium flex items-center justify-between transition-all cursor-pointer border ${
                          isChecked
                            ? 'bg-[#FF4E00]/20 text-white border-[#FF4E00] shadow-sm'
                            : 'bg-white/5 text-zinc-400 border-white/10 hover:bg-white/10 hover:text-white'
                        }`}
                      >
                        <span>{sauce.name}</span>
                        <div
                          className={`w-5 h-5 rounded-md flex items-center justify-center transition-colors ${
                            isChecked
                              ? 'bg-[#FF4E00] text-white font-bold'
                              : 'border border-zinc-600'
                          }`}
                        >
                          {isChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                        </div>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {AVAILABLE_SAUCES.map((sauce) => (
                    <span key={sauce.id} className="bg-white/5 border border-white/10 text-zinc-300 px-3 py-1.5 rounded-xl text-xs sm:text-sm font-medium">
                      {sauce.name}
                    </span>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Extras / Toppings optional */}
          {product.allowExtras && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-base text-white flex items-center gap-2">
                  <Flame className="w-4 h-4 text-[#FF4E00]" />
                  <span>{orderMode === 'delivery' ? 'Agrega un Topping Extra' : 'Toppings Extras Disponibles'}</span>
                </h3>
                <span className="text-xs text-zinc-400">Opcional</span>
              </div>

              {orderMode === 'delivery' ? (
                <div className="space-y-2">
                  {AVAILABLE_EXTRAS.map((extra) => {
                    const isSelected = selectedExtras.some((e) => e.id === extra.id);
                    return (
                      <button
                        key={extra.id}
                        type="button"
                        onClick={() => toggleExtra(extra)}
                        className={`w-full p-3 rounded-xl text-xs sm:text-sm font-medium flex items-center justify-between transition-all cursor-pointer border ${
                          isSelected
                            ? 'bg-[#FF4E00]/20 text-white border-[#FF4E00] shadow-sm'
                            : 'bg-white/5 text-zinc-300 border-white/10 hover:bg-white/10'
                        }`}
                      >
                        <span className="font-semibold">{extra.name}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-[#FF4E00]">
                            +{currency} {extra.price.toFixed(2)}
                          </span>
                          <div
                            className={`w-5 h-5 rounded-md flex items-center justify-center ${
                              isSelected
                                ? 'bg-[#FF4E00] text-white font-bold'
                                : 'border border-zinc-600'
                            }`}
                          >
                            {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {AVAILABLE_EXTRAS.map((extra) => (
                    <div key={extra.id} className="p-2.5 rounded-xl text-xs sm:text-sm font-medium flex items-center justify-between bg-white/5 text-zinc-300 border border-white/10">
                      <span className="font-semibold">{extra.name}</span>
                      <span className="text-xs font-bold text-[#FF4E00]">
                        +{currency} {extra.price.toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Special instructions / Notes (Only in Delivery) */}
          {orderMode === 'delivery' && (
            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-zinc-400">
                Observaciones especiales (opcional):
              </label>
              <input
                type="text"
                placeholder="Ej: Sin cebolla, carne término medio, bien cocido..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full bg-zinc-900 border border-white/15 text-white rounded-xl py-2.5 px-3.5 text-xs sm:text-sm focus:outline-none focus:border-[#FF4E00] placeholder-zinc-500"
              />
            </div>
          )}
        </div>

        {/* Modal Sticky Footer */}
        <div className="p-4 sm:p-5 bg-zinc-900/90 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 shrink-0">
          {orderMode === 'delivery' ? (
            <>
              {/* Quantity Stepper */}
              <div className="flex items-center gap-3 bg-zinc-950 border border-white/15 rounded-2xl p-1.5 shadow-inner">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-9 h-9 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white flex items-center justify-center transition-colors cursor-pointer active:scale-95"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-8 text-center font-black text-lg text-white">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-9 h-9 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white flex items-center justify-center transition-colors cursor-pointer active:scale-95"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              {/* Action Button */}
              <button
                onClick={handleAdd}
                className="w-full sm:w-auto flex-1 py-3.5 px-6 bg-[#FF4E00] hover:bg-[#e04400] text-white font-black rounded-2xl text-sm sm:text-base transition-all shadow-[0_0_20px_rgba(255,78,0,0.4)] active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
              >
                <ShoppingBag className="w-5 h-5" />
                <span>
                  Añadir al Pedido ({currency} {grandTotal.toFixed(2)})
                </span>
              </button>
            </>
          ) : (
            <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 text-xs sm:text-sm text-zinc-300">
                <Utensils className="w-5 h-5 text-[#FF4E00] shrink-0" />
                <span>El mozo se acercará a tu mesa para tomar tu pedido.</span>
              </div>
              <button
                onClick={onClose}
                className="w-full sm:w-auto py-3 px-6 bg-[#FF4E00] hover:bg-[#e04400] text-white font-bold rounded-2xl text-xs sm:text-sm transition-all shadow-[0_0_15px_rgba(255,78,0,0.4)] active:scale-95 cursor-pointer"
              >
                Volver a la carta
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
