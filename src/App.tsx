import React, { useState, useEffect, useMemo } from 'react';
import { ShoppingBag, Store, Bike, ChevronRight, Utensils, Sparkles, AlertCircle, ClipboardList } from 'lucide-react';
import { 
  OrderMode, 
  Category, 
  Product, 
  CartItem, 
  ExtraOption, 
  BusinessConfig 
} from './types';
import { PRODUCTS_DATA, DEFAULT_BUSINESS_CONFIG } from './data/products';
import { Header } from './components/Header';
import { CategoryNav } from './components/CategoryNav';
import { ProductCard } from './components/ProductCard';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { WelcomeModal } from './components/WelcomeModal';
import { CallWaiterModal } from './components/CallWaiterModal';
import { QrGeneratorModal } from './components/QrGeneratorModal';
import { BusinessSettingsModal } from './components/BusinessSettingsModal';

export default function App() {
  // App state
  const [orderMode, setOrderMode] = useState<OrderMode>('welcome');
  const [tableNumber, setTableNumber] = useState<string>('Mesa 1');
  const [selectedCategory, setSelectedCategory] = useState<Category>('Todos');
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  // Modals & Drawers state
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isCallWaiterOpen, setIsCallWaiterOpen] = useState<boolean>(false);
  const [isQrModalOpen, setIsQrModalOpen] = useState<boolean>(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState<boolean>(false);

  // Cart state
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('burger_craft_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Business config state
  const [config, setConfig] = useState<BusinessConfig>(() => {
    try {
      const saved = localStorage.getItem('burger_craft_config');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.phoneWhatsApp === '51987654321' || !parsed.phoneWhatsApp) {
          parsed.phoneWhatsApp = '51944894541';
        }
        return parsed;
      }
      return DEFAULT_BUSINESS_CONFIG;
    } catch {
      return DEFAULT_BUSINESS_CONFIG;
    }
  });

  // Handle URL query parameters (e.g. ?mode=local&table=Mesa%204)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const modeParam = params.get('mode') as OrderMode | null;
    const tableParam = params.get('table');

    if (modeParam === 'local' || modeParam === 'delivery') {
      setOrderMode(modeParam);
    }
    if (tableParam) {
      setTableNumber(tableParam);
    }
  }, []);

  // Sync cart to local storage
  useEffect(() => {
    try {
      localStorage.setItem('burger_craft_cart', JSON.stringify(cartItems));
    } catch (e) {
      console.error('Failed to save cart:', e);
    }
  }, [cartItems]);

  // Sync config to local storage
  useEffect(() => {
    try {
      localStorage.setItem('burger_craft_config', JSON.stringify(config));
    } catch (e) {
      console.error('Failed to save config:', e);
    }
  }, [config]);

  // Categories list
  const categories: Category[] = [
    'Todos',
    'Hamburguesas',
    'Acompañamientos',
    'Bebidas',
    'Postres',
    'Cremas y salsas',
  ];

  // Filter products by Category & Search
  const filteredProducts = useMemo(() => {
    return PRODUCTS_DATA.filter((p) => {
      const matchesCategory =
        selectedCategory === 'Todos' || p.category === selectedCategory;
      const matchesSearch =
        searchQuery.trim() === '' ||
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  // Calculate cart counts
  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalCartPrice = cartItems.reduce(
    (sum, item) => sum + item.unitTotalPrice * item.quantity,
    0
  );

  // Cart operations
  const handleAddToCart = (
    product: Product,
    quantity: number,
    sauces: string[],
    extras: ExtraOption[],
    notes: string,
    unitTotalPrice: number
  ) => {
    // Generate unique ID based on options signature
    const optionsKey = `${product.id}-${sauces.sort().join('-')}-${extras
      .map((e) => e.id)
      .sort()
      .join('-')}-${notes.trim().toLowerCase()}`;

    setCartItems((prevItems) => {
      const existingIndex = prevItems.findIndex((i) => i.cartItemId === optionsKey);
      if (existingIndex > -1) {
        const updated = [...prevItems];
        updated[existingIndex].quantity += quantity;
        return updated;
      } else {
        return [
          ...prevItems,
          {
            cartItemId: optionsKey,
            product,
            quantity,
            options: { sauces, extras, notes },
            unitTotalPrice,
          },
        ];
      }
    });

    // If adding in delivery mode, briefly open or notify cart
  };

  const handleUpdateQuantity = (cartItemId: string, newQty: number) => {
    if (newQty <= 0) {
      handleRemoveItem(cartItemId);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) =>
        item.cartItemId === cartItemId ? { ...item, quantity: newQty } : item
      )
    );
  };

  const handleRemoveItem = (cartItemId: string) => {
    setCartItems((prev) => prev.filter((item) => item.cartItemId !== cartItemId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleSelectMode = (mode: OrderMode, tableNum?: string) => {
    setOrderMode(mode);
    if (tableNum) {
      setTableNumber(tableNum);
    }
  };

  return (
    <div className="min-h-screen bg-[#0F0F0F] text-white flex flex-col font-sans selection:bg-[#FF4E00] selection:text-white">
      
      {/* Navigation Header */}
      <Header
        config={config}
        orderMode={orderMode}
        tableNumber={tableNumber}
        cartCount={totalCartCount}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onOpenWelcome={() => setOrderMode('welcome')}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenCallWaiter={() => setIsCallWaiterOpen(true)}
        onOpenQrModal={() => setIsQrModalOpen(true)}
        onOpenSettings={() => setIsSettingsOpen(true)}
      />

      {/* Hero Banner Section */}
      <section className="bg-gradient-to-b from-[#FF4E00]/10 via-[#0F0F0F] to-[#0F0F0F] py-6 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto bg-[#141414] border border-white/15 rounded-3xl p-6 sm:p-8 relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#FF4E00]/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-2xl">
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest font-extrabold text-[#FF4E00] mb-2">
              <Sparkles className="w-4 h-4" />
              <span>
                {orderMode === 'local' ? 'Carta Digital Interactiva' : 'Pedido & Delivery por WhatsApp'}
              </span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-3 leading-tight">
              Nuestra Carta
            </h2>

            <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
              {orderMode === 'local'
                ? 'Explora nuestros platos artesanales por categoría, consulta ingredientes, detalles y precios. El mozo tomará tu pedido en tu mesa.'
                : 'Selecciona tus hamburguesas favoritas, personaliza tus salsas y envía tu pedido directo a nuestro WhatsApp.'}
            </p>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 pb-28">
        
        {/* Category Pill Navbar */}
        <CategoryNav
          categories={categories}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />

        {/* Results Info */}
        <div className="mt-4 mb-6 flex items-center justify-between text-xs sm:text-sm text-zinc-400 font-medium px-2">
          <span>
            Mostrando <strong>{filteredProducts.length}</strong> {filteredProducts.length === 1 ? 'plato' : 'platos'} en{' '}
            <span className="text-[#FF4E00] font-bold">{selectedCategory}</span>
          </span>

          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="text-[#FF4E00] hover:underline cursor-pointer"
            >
              Limpiar búsqueda ("{searchQuery}")
            </button>
          )}
        </div>

        {/* Product Cards Grid */}
        {filteredProducts.length === 0 ? (
          <div className="py-16 text-center bg-[#141414] border border-white/10 rounded-3xl p-8 max-w-md mx-auto space-y-3">
            <AlertCircle className="w-12 h-12 text-[#FF4E00] mx-auto" />
            <h3 className="font-bold text-xl text-white">
              No encontramos platos
            </h3>
            <p className="text-xs text-zinc-400">
              Prueba buscando con otro nombre o cambiando de categoría.
            </p>
            <button
              onClick={() => {
                setSelectedCategory('Todos');
                setSearchQuery('');
              }}
              className="px-5 py-2.5 bg-[#FF4E00] text-white font-bold text-xs rounded-xl hover:bg-[#e04400] transition-colors cursor-pointer mt-2"
            >
              Ver todos los productos
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                currency={config.currency}
                orderMode={orderMode}
                onSelectProduct={(p) => setSelectedProduct(p)}
              />
            ))}
          </div>
        )}
      </main>

      {/* Floating Sticky Cart Bar at bottom when items present */}
      {cartItems.length > 0 && (
        <div className="fixed bottom-4 left-4 right-4 z-30 max-w-2xl mx-auto animate-bounceIn">
          <div className="bg-[#FF4E00] hover:bg-[#e04400] text-white p-3.5 sm:p-4 rounded-2xl border border-white/20 shadow-[0_10px_30px_rgba(255,78,0,0.5)] flex items-center justify-between gap-3 backdrop-blur-md">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-black/40 flex items-center justify-center text-white font-extrabold text-sm relative">
                {orderMode === 'local' ? <ClipboardList className="w-5 h-5" /> : <ShoppingBag className="w-5 h-5" />}
                <span className="absolute -top-1.5 -right-1.5 bg-white text-[#FF4E00] text-xs w-5 h-5 rounded-full flex items-center justify-center font-black">
                  {totalCartCount}
                </span>
              </div>
              <div>
                <span className="text-xs text-white/80 uppercase tracking-wider font-semibold block">
                  {orderMode === 'local' ? 'Mi Lista de Pedido' : 'Tu Pedido Acumulado'}
                </span>
                <span className="text-lg sm:text-xl font-black text-white">
                  {config.currency} {totalCartPrice.toFixed(2)}
                </span>
              </div>
            </div>

            <button
              onClick={() => setIsCartOpen(true)}
              className="px-5 py-2.5 bg-white text-[#FF4E00] hover:bg-zinc-100 font-black text-xs sm:text-sm rounded-xl transition-all shadow-lg active:scale-95 flex items-center gap-1.5 cursor-pointer"
            >
              <span>{orderMode === 'local' ? 'Ver Lista' : 'Ver Carrito'}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Modals & Slide-overs */}
      {orderMode === 'welcome' && (
        <WelcomeModal
          config={config}
          onSelectMode={handleSelectMode}
        />
      )}

      <ProductDetailModal
        product={selectedProduct}
        currency={config.currency}
        orderMode={orderMode}
        tableNumber={tableNumber}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={isCartOpen}
        cartItems={cartItems}
        config={config}
        orderMode={orderMode}
        tableNumber={tableNumber}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      <CallWaiterModal
        isOpen={isCallWaiterOpen}
        tableNumber={tableNumber}
        config={config}
        onClose={() => setIsCallWaiterOpen(false)}
      />

      <QrGeneratorModal
        isOpen={isQrModalOpen}
        config={config}
        onClose={() => setIsQrModalOpen(false)}
      />

      <BusinessSettingsModal
        isOpen={isSettingsOpen}
        config={config}
        onClose={() => setIsSettingsOpen(false)}
        onSaveConfig={setConfig}
      />

      {/* Footer info */}
      <footer className="bg-[#0B0B0B] border-t border-white/10 py-6 px-4 text-center text-xs text-zinc-400 space-y-2">
        <p className="font-bold text-white">
          {config.name} - {config.subtitle}
        </p>
        <p>{config.address} • {config.schedule}</p>
        <p className="text-[10px] text-zinc-500">
          Menú interactivo digital y pedidos de delivery por WhatsApp.
        </p>
      </footer>

    </div>
  );
}
