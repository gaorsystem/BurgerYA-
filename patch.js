import fs from 'node:fs';

let code = fs.readFileSync('src/components/CartDrawer.tsx', 'utf8');

// Replace everything between "{/* Delivery Type selector */}" and "</form>" with a conditional block
const startIndex = code.indexOf('{/* Delivery Type selector */}');
const endIndex = code.indexOf('</form>', startIndex) + '</form>'.length;

if (startIndex !== -1 && endIndex !== -1) {
  const originalSection = code.substring(startIndex, endIndex);
  
  const newSection = `
              {orderMode === 'delivery' ? (
                <>
                  ${originalSection.replace(/\n/g, '\n                  ')}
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
  `.trim();
  
  code = code.substring(0, startIndex) + newSection + code.substring(endIndex);
  fs.writeFileSync('src/components/CartDrawer.tsx', code);
  console.log("Patched successfully.");
} else {
  console.error("Could not find section to replace");
}
