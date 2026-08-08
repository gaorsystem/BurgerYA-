import React, { useState } from 'react';
import { 
  X, 
  Trash2, 
  Plus, 
  Minus, 
  ShoppingBag, 
  Bike, 
  Store, 
  Send, 
  MapPin, 
  User, 
  Phone, 
  CreditCard, 
  ArrowLeft,
  CheckCircle2,
  FileText,
  ClipboardList
} from 'lucide-react';
import { 
  CartItem, 
  CustomerDetails, 
  BusinessConfig, 
  OrderMode 
} from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  cartItems: CartItem[];
  config: BusinessConfig;
  orderMode: OrderMode;
  tableNumber?: string;
  onClose: () => void;
  onUpdateQuantity: (cartItemId: string, newQty: number) => void;
  onRemoveItem: (cartItemId: string) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  cartItems,
  config,
  orderMode,
  tableNumber = 'Mesa 1',
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}) => {
  if (!isOpen) return null;

  // Customer form state
  const [customer, setCustomer] = useState<CustomerDetails>({
    name: '',
    phone: '',
    address: '',
    reference: '',
    paymentMethod: 'Yape',
    deliveryType: orderMode === 'local' ? 'recojo' : 'delivery',
    tableNumber: tableNumber,
    notes: '',
  });

  const [formSubmitted, setFormSubmitted] = useState(false);

  // Financial calculations
  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.unitTotalPrice * item.quantity,
    0
  );
  
  const isDelivery = customer.deliveryType === 'delivery';
  const deliveryFee = isDelivery ? config.deliveryFee : 0;
  const grandTotal = subtotal + deliveryFee;

  // Generate formatted WhatsApp URL
  const handleSendToWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();

    if (!customer.name.trim() || !customer.phone.trim()) {
      alert('Por favor, ingresa tu Nombre y Teléfono para poder enviar el pedido.');
      return;
    }

    if (isDelivery && !customer.address.trim()) {
      alert('Por favor, ingresa la Dirección de entrega.');
      return;
    }

    // Build plain text message
    let message = `🍔 *¡NUEVO PEDIDO - ${config.name.toUpperCase()}!*\n`;
    message += `----------------------------------\n`;
    message += `👤 *Cliente:* ${customer.name}\n`;
    message += `📞 *Teléfono:* ${customer.phone}\n`;
    
    if (orderMode === 'local') {
      message += `🍽️ *Consumo:* En Local (${customer.tableNumber || tableNumber})\n`;
    } else {
      message += `🛵 *Modalidad:* ${isDelivery ? 'Delivery a Domicilio' : 'Recojo en Tienda'}\n`;
      if (isDelivery) {
        message += `📍 *Dirección:* ${customer.address}\n`;
        if (customer.reference) message += `🏡 *Referencia:* ${customer.reference}\n`;
      }
    }

    message += `💳 *Método de Pago:* ${customer.paymentMethod}\n\n`;
    message += `📋 *DETALLE DEL PEDIDO (${cartItems.length} items):*\n`;

    cartItems.forEach((item, index) => {
      const itemTotal = (item.unitTotalPrice * item.quantity).toFixed(2);
      message += `\n*${index + 1}. ${item.quantity}x ${item.product.name}* - ${config.currency} ${itemTotal}\n`;
      
      if (item.options.sauces.length > 0) {
        message += `   • Salsas: ${item.options.sauces.join(', ')}\n`;
      }
      if (item.options.extras.length > 0) {
        const extrasStr = item.options.extras
          .map((e) => `${e.name} (+${config.currency}${e.price})`)
          .join(', ');
        message += `   • Extras: ${extrasStr}\n`;
      }
      if (item.options.notes) {
        message += `   • Observación: "${item.options.notes}"\n`;
      }
    });

    message += `\n----------------------------------\n`;
    message += `💵 *Subtotal:* ${config.currency} ${subtotal.toFixed(2)}\n`;
    if (isDelivery) {
      message += `🚚 *Envío Delivery:* ${config.currency} ${deliveryFee.toFixed(2)}\n`;
    }
    message += `💰 *TOTAL A PAGAR:* ${config.currency} ${grandTotal.toFixed(2)}\n`;

    if (customer.notes) {
      message += `\n📝 *Notas del Pedido:* ${customer.notes}\n`;
    }

    message += `\n¡Muchas gracias por su preferencia! 🍔🔥`;

    const encodedText = encodeURIComponent(message);
    let cleanPhone = config.phoneWhatsApp.replace(/\D/g, '');
    if (cleanPhone.length === 9) {
      cleanPhone = '51' + cleanPhone;
    }
    const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodedText}`;

    // Open WhatsApp
    window.open(whatsappUrl, '_blank');
    setFormSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/85 backdrop-blur-md animate-fadeIn">
      {/* Drawer content */}
      <div className="w-full max-w-lg bg-[#141414] border-l border-white/15 text-white h-full flex flex-col shadow-2xl relative">
        
        {/* Drawer Header */}
        <div className="p-4 sm:p-5 bg-zinc-900/90 border-b border-white/10 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#FF4E00] flex items-center justify-center text-white font-bold shadow-[0_0_15px_rgba(255,78,0,0.4)]">
              {orderMode === 'delivery' ? <ShoppingBag className="w-5 h-5" /> : <ClipboardList className="w-5 h-5" />}
            </div>
            <div>
              <h2 className="font-extrabold text-xl text-white">
                {orderMode === 'delivery' ? 'Mi Pedido' : 'Mi Lista'}
              </h2>
              <p className="text-xs text-zinc-400">
                {cartItems.length} {cartItems.length === 1 ? 'producto' : 'productos'} seleccionados
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 bg-white/5 hover:bg-white/10 rounded-xl text-zinc-300 transition-colors cursor-pointer border border-white/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-6 custom-scrollbar">
          
          {/* Back to menu shortcut */}
          <button
            onClick={onClose}
            className="w-full py-2.5 px-4 bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-300 hover:text-white rounded-xl text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Seguir agregando productos</span>
          </button>

          {formSubmitted ? (
            <div className="py-8 text-center space-y-6 animate-fadeIn">
              <div className="w-20 h-20 rounded-full bg-emerald-500/20 border-2 border-emerald-500 flex items-center justify-center mx-auto text-emerald-400 shadow-[0_0_30px_rgba(16,185,129,0.4)]">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div>
                <span className="inline-block px-3 py-1 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-bold text-xs rounded-full mb-2">
                  ✓ Pedido enviado a WhatsApp
                </span>
                <h3 className="text-2xl font-black text-white">¡Gracias por tu pedido!</h3>
                <p className="text-xs sm:text-sm text-zinc-300 mt-2 max-w-xs mx-auto leading-relaxed">
                  Tu solicitud ha sido redirigida exitosamente. En breve nuestro equipo confirmará tu pedido por WhatsApp.
                </p>
              </div>

              <div className="p-4 bg-zinc-900/90 border border-white/10 rounded-2xl text-left space-y-2.5 text-xs text-zinc-300 shadow-lg">
                <div className="flex justify-between font-extrabold text-white text-sm border-b border-white/10 pb-2">
                  <span>Resumen del Pedido</span>
                  <span className="text-[#FF4E00]">{config.currency} {grandTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-400">Cliente:</span>
                  <span className="font-semibold text-white">{customer.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-400">Teléfono:</span>
                  <span className="font-semibold text-white">{customer.phone}</span>
                </div>
                {isDelivery ? (
                  <div className="flex justify-between">
                    <span className="text-zinc-400">Entrega:</span>
                    <span className="font-semibold text-white">Delivery ({customer.address})</span>
                  </div>
                ) : (
                  <div className="flex justify-between">
                    <span className="text-zinc-400">Atención:</span>
                    <span className="font-semibold text-white">Recojo en Tienda</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-zinc-400">Método de pago:</span>
                  <span className="font-semibold text-white">{customer.paymentMethod}</span>
                </div>
              </div>

              <div className="space-y-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    let message = `🍔 *¡NUEVO PEDIDO - ${config.name.toUpperCase()}!*\n`;
                    message += `----------------------------------\n`;
                    message += `👤 *Cliente:* ${customer.name}\n`;
                    message += `📞 *Teléfono:* ${customer.phone}\n`;
                    if (orderMode === 'local') {
                      message += `🍽️ *Consumo:* En Local (${customer.tableNumber || tableNumber})\n`;
                    } else {
                      message += `🛵 *Modalidad:* ${isDelivery ? 'Delivery a Domicilio' : 'Recojo en Tienda'}\n`;
                      if (isDelivery) {
                        message += `📍 *Dirección:* ${customer.address}\n`;
                        if (customer.reference) message += `🏡 *Referencia:* ${customer.reference}\n`;
                      }
                    }
                    message += `💳 *Método de Pago:* ${customer.paymentMethod}\n\n`;
                    message += `📋 *DETALLE DEL PEDIDO (${cartItems.length} items):*\n`;
                    cartItems.forEach((item, index) => {
                      const itemTotal = (item.unitTotalPrice * item.quantity).toFixed(2);
                      message += `\n*${index + 1}. ${item.quantity}x ${item.product.name}* - ${config.currency} ${itemTotal}\n`;
                      if (item.options.sauces.length > 0) {
                        message += `   • Salsas: ${item.options.sauces.join(', ')}\n`;
                      }
                      if (item.options.extras.length > 0) {
                        const extrasStr = item.options.extras
                          .map((e) => `${e.name} (+${config.currency}${e.price})`)
                          .join(', ');
                        message += `   • Extras: ${extrasStr}\n`;
                      }
                      if (item.options.notes) {
                        message += `   • Observación: "${item.options.notes}"\n`;
                      }
                    });
                    message += `\n----------------------------------\n`;
                    message += `💵 *Subtotal:* ${config.currency} ${subtotal.toFixed(2)}\n`;
                    if (isDelivery) {
                      message += `🚚 *Envío Delivery:* ${config.currency} ${deliveryFee.toFixed(2)}\n`;
                    }
                    message += `💰 *TOTAL A PAGAR:* ${config.currency} ${grandTotal.toFixed(2)}\n`;
                    if (customer.notes) {
                      message += `\n📝 *Notas del Pedido:* ${customer.notes}\n`;
                    }
                    message += `\n¡Muchas gracias por su preferencia! 🍔🔥`;

                    const encodedText = encodeURIComponent(message);
                    let cleanPhone = config.phoneWhatsApp.replace(/\D/g, '');
                    if (cleanPhone.length === 9) cleanPhone = '51' + cleanPhone;
                    window.open(`https://wa.me/${cleanPhone}?text=${encodedText}`, '_blank');
                  }}
                  className="w-full py-3.5 px-4 bg-[#25D366] hover:bg-[#20bd5a] text-black font-extrabold rounded-xl text-sm transition-all flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_20px_rgba(37,211,102,0.3)] active:scale-95"
                >
                  <Send className="w-4 h-4 fill-current" />
                  <span>Reabrir WhatsApp</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onClearCart();
                    setFormSubmitted(false);
                    onClose();
                  }}
                  className="w-full py-3 px-4 bg-white/10 hover:bg-white/20 text-white font-bold rounded-xl text-sm transition-colors border border-white/10 cursor-pointer"
                >
                  Entendido / Realizar nuevo pedido
                </button>
              </div>
            </div>
          ) : cartItems.length === 0 ? (
            <div className="py-12 text-center text-zinc-400 flex flex-col items-center justify-center space-y-3">
              <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
                {orderMode === 'delivery' ? <ShoppingBag className="w-8 h-8 opacity-50" /> : <ClipboardList className="w-8 h-8 opacity-50" />}
              </div>
              <p>Tu carrito está vacío</p>
              <button
                onClick={onClose}
                className="mt-2 px-6 py-3 bg-[#FF4E00] text-white font-bold text-sm rounded-xl hover:bg-[#e04400] transition-colors cursor-pointer shadow-[0_0_15px_rgba(255,78,0,0.3)]"
              >
                Ver Carta
              </button>
            </div>
          ) : (
            <>
              {/* Product list */}
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-zinc-400">
                  <span>Productos ({cartItems.length})</span>
                  <button
                    onClick={onClearCart}
                    className="text-red-400 hover:text-red-300 flex items-center gap-1 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Vaciar</span>
                  </button>
                </div>

                {cartItems.map((item) => {
                  const itemTotal = item.unitTotalPrice * item.quantity;
                  return (
                    <div
                      key={item.cartItemId}
                      className="p-3.5 bg-zinc-900/60 border border-white/10 rounded-2xl flex gap-3 items-start"
                    >
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-16 h-16 rounded-xl object-cover shrink-0 border border-white/10"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-1">
                          <h4 className="font-bold text-sm text-white truncate">
                            {item.product.name}
                          </h4>
                          <button
                            onClick={() => onRemoveItem(item.cartItemId)}
                            className="text-zinc-500 hover:text-red-400 p-0.5 cursor-pointer"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="text-xs font-black text-[#FF4E00] mt-0.5">
                          {config.currency} {itemTotal.toFixed(2)}
                        </p>

                        {/* Custom Options breakdown */}
                        {(item.options.sauces.length > 0 ||
                          item.options.extras.length > 0 ||
                          item.options.notes) && (
                          <div className="mt-1.5 pt-1.5 border-t border-white/10 text-[11px] text-zinc-400 space-y-0.5">
                            {item.options.sauces.length > 0 && (
                              <p className="truncate">
                                <span className="font-semibold text-zinc-300">
                                  Salsas:
                                </span>{' '}
                                {item.options.sauces.join(', ')}
                              </p>
                            )}
                            {item.options.extras.length > 0 && (
                              <p className="truncate">
                                <span className="font-semibold text-zinc-300">
                                  Extras:
                                </span>{' '}
                                {item.options.extras.map((e) => e.name).join(', ')}
                              </p>
                            )}
                            {item.options.notes && (
                              <p className="italic text-amber-300/90 truncate">
                                "{item.options.notes}"
                              </p>
                            )}
                          </div>
                        )}

                        {/* Quantity controls */}
                        <div className="mt-2.5 flex items-center justify-between">
                          <div className="flex items-center gap-2 bg-zinc-950 border border-white/10 rounded-lg p-1">
                            <button
                              onClick={() =>
                                onUpdateQuantity(item.cartItemId, item.quantity - 1)
                              }
                              className="w-6 h-6 rounded bg-zinc-800 hover:bg-zinc-700 flex items-center justify-center text-white cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-6 text-center text-xs font-bold">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() =>
                                onUpdateQuantity(item.cartItemId, item.quantity + 1)
                              }
                              className="w-6 h-6 rounded bg-zinc-800 hover:bg-zinc-700 flex items-center justify-center text-white cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {orderMode === 'delivery' ? (
                <>
                  {/* Delivery Type selector */}
                  <div className="p-4 bg-zinc-900/60 border border-white/10 rounded-2xl space-y-3">
                    <label className="block text-xs font-bold uppercase tracking-wider text-zinc-300">
                      Tipo de Entrega / Atención:
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setCustomer({ ...customer, deliveryType: 'delivery' })
                        }
                        className={`py-2.5 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 border transition-all cursor-pointer ${
                          customer.deliveryType === 'delivery'
                            ? 'bg-[#FF4E00] text-white border-[#FF4E00] shadow-[0_0_10px_rgba(255,78,0,0.4)]'
                            : 'bg-zinc-950/60 text-zinc-400 border-white/10'
                        }`}
                      >
                        <Bike className="w-4 h-4" />
                        <span>Delivery</span>
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setCustomer({ ...customer, deliveryType: 'recojo' })
                        }
                        className={`py-2.5 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 border transition-all cursor-pointer ${
                          customer.deliveryType === 'recojo'
                            ? 'bg-[#FF4E00] text-white border-[#FF4E00] shadow-[0_0_10px_rgba(255,78,0,0.4)]'
                            : 'bg-zinc-950/60 text-zinc-400 border-white/10'
                        }`}
                      >
                        <Store className="w-4 h-4" />
                        <span>Recojo en Tienda</span>
                      </button>
                    </div>
                  </div>

                  {/* Customer Details Form */}
                  <form onSubmit={handleSendToWhatsApp} className="space-y-3">
                    <div className="text-xs font-bold uppercase tracking-wider text-zinc-300">
                      Datos del Cliente:
                    </div>

                    <div className="space-y-2.5">
                      {/* Name */}
                      <div className="relative">
                        <User className="w-4 h-4 text-zinc-400 absolute left-3 top-3" />
                        <input
                          type="text"
                          placeholder="Nombre y Apellidos *"
                          value={customer.name}
                          onChange={(e) =>
                            setCustomer({ ...customer, name: e.target.value })
                          }
                          required
                          className="w-full bg-zinc-900 border border-white/15 text-white text-xs sm:text-sm rounded-xl py-2.5 pl-9 pr-3 focus:outline-none focus:border-[#FF4E00] placeholder-zinc-500"
                        />
                      </div>

                      {/* Phone */}
                      <div className="relative">
                        <Phone className="w-4 h-4 text-zinc-400 absolute left-3 top-3" />
                        <input
                          type="tel"
                          placeholder="Teléfono / WhatsApp *"
                          value={customer.phone}
                          onChange={(e) =>
                            setCustomer({ ...customer, phone: e.target.value })
                          }
                          required
                          className="w-full bg-zinc-900 border border-white/15 text-white text-xs sm:text-sm rounded-xl py-2.5 pl-9 pr-3 focus:outline-none focus:border-[#FF4E00] placeholder-zinc-500"
                        />
                      </div>

                      {/* Address if delivery */}
                      {isDelivery && (
                        <>
                          <div className="relative">
                            <MapPin className="w-4 h-4 text-zinc-400 absolute left-3 top-3" />
                            <input
                              type="text"
                              placeholder="Dirección exacta de entrega *"
                              value={customer.address}
                              onChange={(e) =>
                                setCustomer({ ...customer, address: e.target.value })
                              }
                              required
                              className="w-full bg-zinc-900 border border-white/15 text-white text-xs sm:text-sm rounded-xl py-2.5 pl-9 pr-3 focus:outline-none focus:border-[#FF4E00] placeholder-zinc-500"
                            />
                          </div>
                          <div>
                            <input
                              type="text"
                              placeholder="Referencia (Ej: al frente del parque, dpto 302)"
                              value={customer.reference}
                              onChange={(e) =>
                                setCustomer({ ...customer, reference: e.target.value })
                              }
                              className="w-full bg-zinc-900 border border-white/15 text-white text-xs sm:text-sm rounded-xl py-2.5 px-3 focus:outline-none focus:border-[#FF4E00] placeholder-zinc-500"
                            />
                          </div>
                        </>
                      )}

                      {/* Payment Method */}
                      <div>
                        <label className="block text-[11px] font-bold text-zinc-400 mb-1">
                          Método de Pago:
                        </label>
                        <div className="grid grid-cols-4 gap-1.5">
                          {(['Yape', 'Plin', 'Efectivo', 'Tarjeta'] as const).map(
                            (pm) => (
                              <button
                                key={pm}
                                type="button"
                                onClick={() =>
                                  setCustomer({ ...customer, paymentMethod: pm })
                                }
                                className={`py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                                  customer.paymentMethod === pm
                                    ? 'bg-[#FF4E00] text-white border-[#FF4E00]'
                                    : 'bg-zinc-900 text-zinc-400 border-white/10'
                                }`}
                              >
                                {pm}
                              </button>
                            )
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Summary calculation box */}
                    <div className="p-4 bg-zinc-900/80 border border-white/10 rounded-2xl space-y-2 mt-4 text-xs sm:text-sm">
                      <div className="flex justify-between text-zinc-400">
                        <span>Subtotal:</span>
                        <span className="font-bold text-white">
                          {config.currency} {subtotal.toFixed(2)}
                        </span>
                      </div>

                      {isDelivery && (
                        <div className="flex justify-between text-zinc-400">
                          <span>Costo de Envío (Delivery):</span>
                          <span className="font-bold text-white">
                            {config.currency} {deliveryFee.toFixed(2)}
                          </span>
                        </div>
                      )}

                      <div className="pt-2 border-t border-white/10 flex justify-between text-base sm:text-lg font-black text-[#FF4E00]">
                        <span>Total a Pagar:</span>
                        <span>
                          {config.currency} {grandTotal.toFixed(2)}
                        </span>
                      </div>
                    </div>

                    {/* Submit button */}
                    <button
                      type="submit"
                      className="w-full py-4 px-6 bg-[#25D366] hover:bg-[#20bd5a] text-black font-black rounded-2xl text-base transition-all shadow-[0_0_20px_rgba(37,211,102,0.4)] active:scale-95 flex items-center justify-center gap-2 cursor-pointer mt-2"
                    >
                      <Send className="w-5 h-5 fill-current" />
                      <span>Enviar Pedido a WhatsApp</span>
                    </button>
                  </form>
                </>
              ) : (
                <>
                  {/* Summary calculation box for local mode */}
                  <div className="p-4 bg-zinc-900/80 border border-white/10 rounded-2xl space-y-2 mt-4 text-xs sm:text-sm">
                    <div className="flex justify-between text-base sm:text-lg font-black text-[#FF4E00]">
                      <span>Total Estimado:</span>
                      <span>
                        {config.currency} {subtotal.toFixed(2)}
                      </span>
                    </div>
                  </div>

                  <div className="p-4 bg-white/5 border border-white/10 rounded-2xl space-y-3 mt-4 text-center">
                    <ClipboardList className="w-8 h-8 text-[#FF4E00] mx-auto opacity-80" />
                    <p className="text-sm text-zinc-300 font-medium">
                      Esta es tu lista de pedido. Puedes dictársela al mozo cuando se acerque a tu mesa.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        onClearCart();
                        onClose();
                      }}
                      className="w-full py-3 px-6 bg-white/10 hover:bg-white/20 text-white font-bold rounded-xl text-sm transition-all border border-white/10 cursor-pointer mt-2"
                    >
                      Limpiar lista y cerrar
                    </button>
                  </div>
                </>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
