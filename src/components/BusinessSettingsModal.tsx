import React, { useState } from 'react';
import { X, Settings, Phone, Store, MapPin, DollarSign, Save, Palette, Check } from 'lucide-react';
import { BusinessConfig, ColorTheme } from '../types';

interface BusinessSettingsModalProps {
  isOpen: boolean;
  config: BusinessConfig;
  onClose: () => void;
  onSaveConfig: (updatedConfig: BusinessConfig) => void;
}

export const BusinessSettingsModal: React.FC<BusinessSettingsModalProps> = ({
  isOpen,
  config,
  onClose,
  onSaveConfig,
}) => {
  if (!isOpen) return null;

  const [form, setForm] = useState<BusinessConfig>({ ...config });
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveConfig(form);
    setSavedSuccess(true);
    setTimeout(() => {
      setSavedSuccess(false);
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
      <div className="w-full max-w-md bg-[#141414] border border-white/15 rounded-3xl p-6 text-white shadow-2xl relative animate-scaleIn">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 bg-white/5 hover:bg-white/10 rounded-xl text-zinc-300 transition-colors cursor-pointer border border-white/10"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center mb-5">
          <div className="w-12 h-12 mx-auto bg-[#FF4E00] text-white rounded-2xl flex items-center justify-center mb-2 shadow-[0_0_15px_rgba(255,78,0,0.4)]">
            <Settings className="w-6 h-6" />
          </div>
          <h3 className="font-extrabold text-2xl text-white">
            Configuración del Negocio
          </h3>
          <p className="text-xs text-zinc-400">
            Personaliza el número de WhatsApp para recibir pedidos y datos de tu local
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-zinc-400 mb-1">
              Nombre de la Hamburguesería:
            </label>
            <div className="relative">
              <Store className="w-4 h-4 text-[#FF4E00] absolute left-3 top-3" />
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
                className="w-full bg-zinc-900 border border-white/15 text-white text-xs sm:text-sm rounded-xl py-2.5 pl-9 pr-3 focus:outline-none focus:border-[#FF4E00]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-zinc-400 mb-1">
              Número de WhatsApp (con código de país):
            </label>
            <div className="relative">
              <Phone className="w-4 h-4 text-[#FF4E00] absolute left-3 top-3" />
              <input
                type="text"
                value={form.phoneWhatsApp}
                onChange={(e) => setForm({ ...form, phoneWhatsApp: e.target.value })}
                placeholder="51987654321"
                required
                className="w-full bg-zinc-900 border border-white/15 text-white text-xs sm:text-sm rounded-xl py-2.5 pl-9 pr-3 focus:outline-none focus:border-[#FF4E00]"
              />
            </div>
            <p className="text-[10px] text-zinc-500 mt-1">
              Ejemplo Perú: 51987654321 (sin espacios ni guiones).
            </p>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-zinc-400 mb-1">
              Dirección del Local:
            </label>
            <div className="relative">
              <MapPin className="w-4 h-4 text-[#FF4E00] absolute left-3 top-3" />
              <input
                type="text"
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                required
                className="w-full bg-zinc-900 border border-white/15 text-white text-xs sm:text-sm rounded-xl py-2.5 pl-9 pr-3 focus:outline-none focus:border-[#FF4E00]"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-zinc-400 mb-1">
                Costo Delivery (S/):
              </label>
              <input
                type="number"
                step="0.5"
                value={form.deliveryFee}
                onChange={(e) => setForm({ ...form, deliveryFee: parseFloat(e.target.value) || 0 })}
                className="w-full bg-zinc-900 border border-white/15 text-white text-xs sm:text-sm rounded-xl py-2.5 px-3 focus:outline-none focus:border-[#FF4E00]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-zinc-400 mb-1">
                Símbolo Moneda:
              </label>
              <input
                type="text"
                value={form.currency}
                onChange={(e) => setForm({ ...form, currency: e.target.value })}
                className="w-full bg-zinc-900 border border-white/15 text-white text-xs sm:text-sm rounded-xl py-2.5 px-3 focus:outline-none focus:border-[#FF4E00]"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 bg-[#FF4E00] hover:bg-[#e04400] text-white font-black rounded-2xl text-sm transition-transform active:scale-95 shadow-[0_0_20px_rgba(255,78,0,0.4)] flex items-center justify-center gap-2 cursor-pointer mt-4"
          >
            {savedSuccess ? (
              <>
                <Check className="w-5 h-5 text-white" />
                <span>¡Cambios Guardados!</span>
              </>
            ) : (
              <>
                <Save className="w-5 h-5" />
                <span>Guardar Configuración</span>
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};
