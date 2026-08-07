import React from 'react';
import { Plus, Flame, Sparkles, Clock, Eye } from 'lucide-react';
import { Product, OrderMode } from '../types';

interface ProductCardProps {
  product: Product;
  currency: string;
  orderMode: OrderMode;
  onSelectProduct: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  currency,
  orderMode,
  onSelectProduct,
}) => {
  const getBadgeStyle = (badge: string) => {
    switch (badge) {
      case 'popular':
        return 'bg-[#FF4E00] text-white font-black shadow-[0_0_10px_rgba(255,78,0,0.5)]';
      case 'recomendado':
        return 'bg-amber-500 text-black font-extrabold';
      case 'picante':
        return 'bg-red-600 text-white font-bold';
      case 'vegetariano':
        return 'bg-emerald-600 text-white font-bold';
      default:
        return 'bg-zinc-800 text-zinc-200';
    }
  };

  return (
    <div
      onClick={() => onSelectProduct(product)}
      className="group relative bg-[#141414] hover:bg-[#1a1a1a] border border-white/10 hover:border-[#FF4E00]/40 rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-[0_10px_25px_rgba(0,0,0,0.8)] hover:-translate-y-1 cursor-pointer flex flex-col sm:flex-row h-full"
    >
      {/* Image Container */}
      <div className="relative w-full sm:w-2/5 h-48 sm:h-auto overflow-hidden shrink-0">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t sm:bg-gradient-to-r from-[#141414] via-transparent to-transparent opacity-80" />

        {/* Category Pill Badge on image top-left */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 z-10">
          <span className="px-2.5 py-1 rounded-full text-[10px] uppercase tracking-wider font-bold bg-black/80 text-zinc-300 border border-white/10 backdrop-blur-md">
            {product.category}
          </span>
        </div>

        {/* Badges top right */}
        {product.badges && product.badges.length > 0 && (
          <div className="absolute top-3 right-3 flex flex-col gap-1 z-10 items-end">
            {product.badges.map((b) => (
              <span
                key={b}
                className={`px-2 py-0.5 rounded-full text-[10px] uppercase tracking-wider shadow-md ${getBadgeStyle(b)}`}
              >
                {b === 'popular' && '🔥 Top'}
                {b === 'recomendado' && '⭐ Chef'}
                {b === 'picante' && '🌶️ Picante'}
                {b === 'vegetariano' && '🌱 Veggie'}
                {b === 'nuevo' && '✨ Nuevo'}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Product Content Details */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-start justify-between gap-2 mb-1">
            <h3 className="font-bold text-lg sm:text-xl text-white group-hover:text-[#FF4E00] transition-colors leading-snug">
              {product.name}
            </h3>
          </div>

          <p className="text-sm sm:text-base text-zinc-400 line-clamp-2 leading-relaxed mb-3">
            {product.description}
          </p>
        </div>

        {/* Footer info: Price & Add/View Button */}
        <div className="pt-3 flex items-center justify-between border-t border-white/10 mt-auto">
          <div>
            <span className="text-[10px] text-zinc-500 block uppercase tracking-wider font-semibold">
              Precio
            </span>
            <span className="text-xl sm:text-2xl font-black text-[#FF4E00] tracking-tight">
              {currency} {product.price.toFixed(2)}
            </span>
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              onSelectProduct(product);
            }}
            className="px-4 py-2 rounded-xl bg-[#FF4E00] hover:bg-[#e04400] text-white font-bold text-xs sm:text-sm flex items-center gap-1.5 transition-all shadow-[0_0_15px_rgba(255,78,0,0.3)] active:scale-95 cursor-pointer"
          >
            {orderMode === 'delivery' ? (
              <>
                <Plus className="w-4 h-4" />
                <span>Agregar</span>
              </>
            ) : (
              <>
                <Eye className="w-4 h-4" />
                <span>Ver plato</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
