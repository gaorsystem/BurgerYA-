import fs from 'node:fs';

let code = fs.readFileSync('src/components/CartDrawer.tsx', 'utf8');

// The missing tags seem to be:
code = code.replace(/\{pm\}\n                                          \)/g, '{pm}\n                                            </button>\n                                          )');

code = code.replace(/<\/span>\n                                    \)}/g, '</span>\n                                      </div>\n                                    )}');

code = code.replace(/\{config\.currency\} \{grandTotal\.toFixed\(2\)\}\n                                      <\/span>/g, '{config.currency} {grandTotal.toFixed(2)}\n                                      </span>\n                                    </div>\n                                  </div>');

code = code.replace(/<span>Enviar Pedido a WhatsApp<\/span>\n                                <\/form>/g, '<span>Enviar Pedido a WhatsApp</span>\n                                  </button>\n                                </form>');

code = code.replace(/\{config\.currency\} \{subtotal\.toFixed\(2\)\}\n                      <\/span>/g, '{config.currency} {subtotal.toFixed(2)}\n                      </span>\n                    </div>\n                  </div>');

code = code.replace(/Limpiar lista y cerrar/g, 'Limpiar lista y cerrar\n                    </button>\n                  </div>');

fs.writeFileSync('src/components/CartDrawer.tsx', code);
