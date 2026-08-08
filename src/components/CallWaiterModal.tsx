import React, { useState } from 'react';
import { X, Bell, Receipt, Utensils, Send, CheckCircle2 } from 'lucide-react';
import { BusinessConfig } from '../types';

interface CallWaiterModalProps {
  isOpen: boolean;
  tableNumber: string;
  config: BusinessConfig;
  onClose: () => void;
}

export const CallWaiterModal: React.FC<CallWaiterModalProps> = ({
  isOpen,
  tableNumber,
  config,
  onClose,
}) => {
  if (!isOpen) return null;

  const [requestType, setRequestType] = useState<'asistencia' | 'cuenta' | 'cubiertos' | 'otro'>('asistencia');
  const [currentTable, setCurrentTable] = useState(tableNumber || 'Mesa 1');
  const [sentSuccess, setSentSuccess] = useState(false);

  const handleSendRequest = (e: React.FormEvent) => {
    e.preventDefault();

    let textType = 'Asistencia de mozo en mesa';
    if (requestType === 'cuenta') textType = 'Solicitud de Cuenta / Pedir la Cuenta';
    if (requestType === 'cubiertos') textType = 'Servilletas, cubiertos o cremas extra';

    const message = `🔔 *¡SOLICITUD DE ATENCIÓN EN MESA - ${config.name.toUpperCase()}!*\n` +
      `----------------------------------\n` +
      `📍 *Ubicación:* ${currentTable}\n` +
      `📣 *Solicitud:* ${textType}\n` +
      `⏱️ *Hora:* ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}\n\n` +
      `Por favor acercarse a la mesa. ¡Gracias!`;

    const encodedText = encodeURIComponent(message);
    let cleanPhone = config.phoneWhatsApp.replace(/\D/g, '');
    if (cleanPhone.length === 9) {
      cleanPhone = '51' + cleanPhone;
    }
    const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodedText}`;

    window.open(whatsappUrl, '_blank');
    setSentSuccess(true);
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

        {!sentSuccess ? (
          <form onSubmit={handleSendRequest} className="space-y-5">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto bg-[#FF4E00]/20 text-[#FF4E00] rounded-2xl flex items-center justify-center mb-3 border border-[#FF4E00]/30 shadow-[0_0_15px_rgba(255,78,0,0.3)]">
                <Bell className="w-8 h-8 animate-bounce" />
              </div>
              <h3 className="font-extrabold text-2xl text-white">
                Atención en Mesa
              </h3>
              <p className="text-xs text-zinc-400 mt-1">
                ¿En qué podemos ayudarte en tu mesa?
              </p>
            </div>

            {/* Table input */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-zinc-400 mb-1">
                Número de Mesa:
              </label>
              <input
                type="text"
                value={currentTable}
                onChange={(e) => setCurrentTable(e.target.value)}
                required
                className="w-full bg-zinc-900 border border-white/15 text-white rounded-xl py-2.5 px-3.5 font-extrabold text-center text-base focus:outline-none focus:border-[#FF4E00]"
              />
            </div>

            {/* Option buttons */}
            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-zinc-400">
                Selecciona tu solicitud:
              </label>

              <button
                type="button"
                onClick={() => setRequestType('asistencia')}
                className={`w-full p-3.5 rounded-2xl text-xs sm:text-sm font-bold flex items-center gap-3 border transition-all cursor-pointer ${
                  requestType === 'asistencia'
                    ? 'bg-[#FF4E00] text-white border-[#FF4E00] shadow-[0_0_15px_rgba(255,78,0,0.4)]'
                    : 'bg-zinc-900 text-zinc-300 border-white/10'
                }`}
              >
                <Bell className="w-5 h-5 shrink-0" />
                <div className="text-left">
                  <div>Llamar al Mozo</div>
                  <div className="text-[10px] font-normal opacity-80">
                    Necesito ayuda o realizar un pedido adicional
                  </div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setRequestType('cuenta')}
                className={`w-full p-3.5 rounded-2xl text-xs sm:text-sm font-bold flex items-center gap-3 border transition-all cursor-pointer ${
                  requestType === 'cuenta'
                    ? 'bg-[#FF4E00] text-white border-[#FF4E00] shadow-[0_0_15px_rgba(255,78,0,0.4)]'
                    : 'bg-zinc-900 text-zinc-300 border-white/10'
                }`}
              >
                <Receipt className="w-5 h-5 shrink-0" />
                <div className="text-left">
                  <div>Pedir la Cuenta</div>
                  <div className="text-[10px] font-normal opacity-80">
                    Solicitar comprobante o pago con Yape/POS/Efectivo
                  </div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setRequestType('cubiertos')}
                className={`w-full p-3.5 rounded-2xl text-xs sm:text-sm font-bold flex items-center gap-3 border transition-all cursor-pointer ${
                  requestType === 'cubiertos'
                    ? 'bg-[#FF4E00] text-white border-[#FF4E00] shadow-[0_0_15px_rgba(255,78,0,0.4)]'
                    : 'bg-zinc-900 text-zinc-300 border-white/10'
                }`}
              >
                <Utensils className="w-5 h-5 shrink-0" />
                <div className="text-left">
                  <div>Servilletas / Cubiertos / Cremas</div>
                  <div className="text-[10px] font-normal opacity-80">
                    Pedir utensilios o ají extra a la mesa
                  </div>
                </div>
              </button>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-[#FF4E00] hover:bg-[#e04400] text-white font-black rounded-2xl text-sm transition-transform active:scale-95 shadow-[0_0_20px_rgba(255,78,0,0.4)] flex items-center justify-center gap-2 cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>Llamar al Personal por WhatsApp</span>
            </button>
          </form>
        ) : (
          <div className="text-center py-6 space-y-4">
            <CheckCircle2 className="w-16 h-16 text-[#FF4E00] mx-auto animate-bounce" />
            <h3 className="font-extrabold text-2xl text-white">
              ¡Llamado Enviado!
            </h3>
            <p className="text-xs text-zinc-300">
              Un miembro de nuestro equipo se acercará a la <strong className="text-[#FF4E00]">{currentTable}</strong> en breves momentos.
            </p>
            <button
              onClick={onClose}
              className="px-6 py-2.5 bg-zinc-800 hover:bg-zinc-700 text-white font-bold text-xs rounded-xl transition-colors cursor-pointer border border-white/10"
            >
              Cerrar y seguir viendo el menú
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
