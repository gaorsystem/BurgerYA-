import React, { useState } from 'react';
import { X, QrCode, Printer, Download, Copy, Check, Store, Bike } from 'lucide-react';
import { BusinessConfig } from '../types';

interface QrGeneratorModalProps {
  isOpen: boolean;
  config: BusinessConfig;
  onClose: () => void;
}

export const QrGeneratorModal: React.FC<QrGeneratorModalProps> = ({
  isOpen,
  config,
  onClose,
}) => {
  if (!isOpen) return null;

  const [tableNum, setTableNum] = useState('Mesa 1');
  const [qrType, setQrType] = useState<'local' | 'delivery'>('local');
  const [copied, setCopied] = useState(false);

  // Current URL or target URL
  const baseUrl = window.location.origin + window.location.pathname;
  const qrTargetUrl = `${baseUrl}?mode=${qrType}${qrType === 'local' ? `&table=${encodeURIComponent(tableNum)}` : ''}`;

  // Use a clean external high-res QR code service URL
  const qrImageUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(
    qrTargetUrl
  )}&color=05231c&bgcolor=ffffff`;

  const handleCopy = () => {
    navigator.clipboard.writeText(qrTargetUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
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
            <QrCode className="w-6 h-6" />
          </div>
          <h3 className="font-extrabold text-2xl text-white">
            Generador de QR
          </h3>
          <p className="text-xs text-zinc-400">
            Crea el código QR para pegar en las mesas del local o flyers de delivery
          </p>
        </div>

        {/* Mode & Table Selector */}
        <div className="space-y-3 mb-5">
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => setQrType('local')}
              className={`py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 border transition-all cursor-pointer ${
                qrType === 'local'
                  ? 'bg-[#FF4E00] text-white border-[#FF4E00] shadow-[0_0_10px_rgba(255,78,0,0.4)]'
                  : 'bg-zinc-900 text-zinc-400 border-white/10'
              }`}
            >
              <Store className="w-4 h-4" />
              <span>Para Mesa (Local)</span>
            </button>

            <button
              onClick={() => setQrType('delivery')}
              className={`py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 border transition-all cursor-pointer ${
                qrType === 'delivery'
                  ? 'bg-[#FF4E00] text-white border-[#FF4E00] shadow-[0_0_10px_rgba(255,78,0,0.4)]'
                  : 'bg-zinc-900 text-zinc-400 border-white/10'
              }`}
            >
              <Bike className="w-4 h-4" />
              <span>Para Delivery</span>
            </button>
          </div>

          {qrType === 'local' && (
            <div>
              <label className="block text-[11px] font-bold text-zinc-400 mb-1">
                Escribe o selecciona el número de Mesa:
              </label>
              <input
                type="text"
                value={tableNum}
                onChange={(e) => setTableNum(e.target.value)}
                placeholder="Ej: Mesa 1, Mesa 2, Barra 3"
                className="w-full bg-zinc-900 border border-white/15 text-white rounded-xl py-2 px-3 text-xs sm:text-sm font-bold text-center focus:outline-none focus:border-[#FF4E00]"
              />
            </div>
          )}
        </div>

        {/* Printable QR Card */}
        <div className="p-5 bg-white text-black rounded-2xl shadow-xl border border-white/20 text-center space-y-3 mb-5 print-area">
          <div className="font-black text-xl text-black">
            {config.name}
          </div>
          
          <div className="inline-block p-3 bg-zinc-100 rounded-2xl border border-zinc-200 shadow-inner">
            <img
              src={qrImageUrl}
              alt="Código QR del Menú"
              className="w-48 h-48 mx-auto rounded-lg"
            />
          </div>

          <div className="space-y-0.5">
            <p className="font-extrabold text-sm text-black">
              {qrType === 'local' ? `Escanea para pedir en ${tableNum}` : 'Escanea para pedir Delivery por WhatsApp'}
            </p>
            <p className="text-[11px] text-zinc-600">
              Apunta la cámara de tu celular aquí 📲
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2">
          <button
            onClick={handleCopy}
            className="flex-1 py-2.5 px-3 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer border border-white/10"
          >
            {copied ? <Check className="w-4 h-4 text-[#FF4E00]" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Copiado!' : 'Copiar Link'}</span>
          </button>

          <a
            href={qrImageUrl}
            download={`QR-${config.name}-${qrType}.png`}
            target="_blank"
            rel="noreferrer"
            className="flex-1 py-2.5 px-3 bg-[#FF4E00] hover:bg-[#e04400] text-white rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 transition-colors cursor-pointer shadow-[0_0_15px_rgba(255,78,0,0.3)]"
          >
            <Download className="w-4 h-4" />
            <span>Descargar QR</span>
          </a>
        </div>

      </div>
    </div>
  );
};
