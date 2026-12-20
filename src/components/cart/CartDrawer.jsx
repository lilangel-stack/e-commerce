import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, Trash2, ShoppingBag, ShieldCheck, ArrowRight, FileText } from 'lucide-react';
import { useCartStore } from '../../store/useCartStore';
import { useUIStore } from '../../store/useUIStore';
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll';
import { formatPrice } from '../../services/watchService';
import { LuxuryButton } from '../ui/LuxuryButton';
import { InvoiceModal } from './InvoiceModal';
import { generateInvoiceNumber, formatInvoiceDate } from '../../utils/invoiceGenerator';

export function CartDrawer() {
  const isOpen = useUIStore((state) => state.isCartOpen);
  const closeCart = useUIStore((state) => state.closeCart);
  const [proformaInvoice, setProformaInvoice] = useState(null);

  const items = useCartStore((state) => state.items);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const subtotal = useCartStore((state) =>
    state.items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  );
  const totalItems = useCartStore((state) =>
    state.items.reduce((sum, item) => sum + item.quantity, 0)
  );

  useLockBodyScroll(isOpen || Boolean(proformaInvoice));

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen && !proformaInvoice) closeCart();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, proformaInvoice, closeCart]);

  const handleOpenProforma = () => {
    setProformaInvoice({
      invoiceNumber: generateInvoiceNumber('proforma'),
      issuedAt: formatInvoiceDate(new Date()),
      status: 'proforma',
      items: [...items],
      totalItems,
      subtotal,
      total: subtotal,
      customerName: '',
      customerEmail: '',
      deliveryCity: '',
      paymentMethod: 'Por seleccionar en el pago',
    });
  };

  return (
    <>
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Fondo atenuado */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            onClick={closeCart}
            className="fixed inset-0 z-50 bg-[#08090B]/75 backdrop-blur-sm"
            aria-hidden="true"
          />

          {/* Panel lateral animado */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-md bg-[#0E1014] border-l border-[#F5F3EF]/10 shadow-2xl flex flex-col"
            role="dialog"
            aria-modal="true"
            aria-label="Bolsa de compra"
          >
            {/* Encabezado */}
            <div className="flex items-center justify-between px-6 sm:px-8 py-6 border-b border-[#F5F3EF]/[0.08]">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#C8CDD6]">
                  Adquisición Privada
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-light text-[#F5F3EF] mt-0.5">
                  Tu Selección ({totalItems})
                </h2>
              </div>
              <button
                type="button"
                onClick={closeCart}
                aria-label="Cerrar bolsa"
                className="p-2 text-[#92949A] hover:text-[#F5F3EF] transition-colors rounded-full hover:bg-[#15171B]"
              >
                <X className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </div>

            {/* Contenido */}
            <div className="flex-1 overflow-y-auto px-6 sm:px-8 py-6">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-14">
                  <div className="h-16 w-16 rounded-full border border-[#C8CDD6]/25 bg-[#15171B]/60 flex items-center justify-center mb-6">
                    <ShoppingBag className="h-6 w-6 text-[#C8CDD6]/80" strokeWidth={1.3} />
                  </div>
                  <h3 className="font-display text-3xl font-light text-[#F5F3EF]">
                    Tu Bolsa Está Vacía
                  </h3>
                  <p className="mt-3 max-w-xs text-sm font-light text-[#92949A] leading-relaxed">
                    Explora nuestras colecciones de alta relojería suiza y selecciona tus piezas favoritas.
                  </p>
                  <div className="mt-8">
                    <Link to="/watches" onClick={closeCart}>
                      <LuxuryButton variant="outline" size="sm" className="rounded-full">
                        Explorar Relojes
                      </LuxuryButton>
                    </Link>
                  </div>
                </div>
              ) : (
                <ul className="space-y-6">
                  <AnimatePresence initial={false}>
                    {items.map((item) => (
                      <motion.li
                        key={item.id}
                        layout
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: 40 }}
                        transition={{ duration: 0.35 }}
                        className="flex gap-4 pb-6 border-b border-[#F5F3EF]/[0.07] last:border-b-0"
                      >
                        <Link
                          to={`/watches/${item.slug}`}
                          onClick={closeCart}
                          className="h-24 w-20 shrink-0 rounded-xl bg-[#08090B] overflow-hidden flex items-center justify-center"
                        >
                          <img
                            src={item.image}
                            alt={item.name}
                            className="h-full w-full object-cover hover:scale-105 transition-transform duration-500"
                          />
                        </Link>

                        <div className="flex-1 min-w-0 flex flex-col justify-between">
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#C8CDD6]">
                                  {item.collection}
                                </p>
                                <Link
                                  to={`/watches/${item.slug}`}
                                  onClick={closeCart}
                                  className="font-display text-xl text-[#F5F3EF] hover:text-[#E5E9F0] transition-colors leading-tight block mt-0.5"
                                >
                                  {item.name}
                                </Link>
                              </div>
                              <button
                                type="button"
                                onClick={() => removeItem(item.id)}
                                aria-label={`Eliminar ${item.name}`}
                                className="p-1 text-[#92949A] hover:text-red-400 transition-colors"
                              >
                                <Trash2 className="h-4 w-4" strokeWidth={1.4} />
                              </button>
                            </div>
                            <p className="mt-1 text-[11px] text-[#92949A] truncate">
                              {item.material}
                            </p>
                          </div>

                          <div className="mt-4 flex items-center justify-between">
                            <div className="inline-flex items-center rounded-full border border-[#F5F3EF]/12 bg-[#15171B] overflow-hidden">
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                aria-label="Reducir cantidad"
                                className="px-2.5 py-1.5 text-[#92949A] hover:text-[#F5F3EF] transition-colors"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="px-3 font-mono text-xs text-[#F5F3EF]">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                aria-label="Aumentar cantidad"
                                className="px-2.5 py-1.5 text-[#92949A] hover:text-[#F5F3EF] transition-colors"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>

                            <span className="font-mono text-sm text-[#F5F3EF]">
                              {formatPrice(item.price * item.quantity)}
                            </span>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              )}
            </div>

            {/* Totales */}
            {items.length > 0 && (
              <div className="border-t border-[#F5F3EF]/10 bg-[#0B0D10] px-6 sm:px-8 py-6 space-y-4">
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between text-[#92949A]">
                    <span>Subtotal</span>
                    <span className="font-mono text-[#F5F3EF]">{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-[#92949A]">
                    <span>Envío Blindado Asegurado</span>
                    <span className="font-mono text-[#C8CDD6] uppercase tracking-wider">
                      Cortesía
                    </span>
                  </div>
                  <div className="pt-3 border-t border-[#F5F3EF]/10 flex justify-between items-baseline">
                    <span className="uppercase tracking-[0.2em] text-[#F5F3EF] font-medium">
                      Total Estimado
                    </span>
                    <span className="font-display text-2xl text-[#F5F3EF]">
                      {formatPrice(subtotal)}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-[11px] text-[#92949A]">
                  <ShieldCheck className="h-4 w-4 text-[#C8CDD6] shrink-0" strokeWidth={1.4} />
                  <span>Incluye Garantía Internacional de Ginebra de 10 Años y Certificado</span>
                </div>

                <div className="space-y-2.5">
                  <Link to="/cart" onClick={closeCart} className="block">
                    <LuxuryButton variant="primary" className="w-full rounded-full">
                      <span>Ir a Pagar</span>
                      <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
                    </LuxuryButton>
                  </Link>
                  <LuxuryButton
                    type="button"
                    variant="outline"
                    className="w-full rounded-full"
                    onClick={handleOpenProforma}
                  >
                    <FileText className="h-4 w-4" strokeWidth={1.6} />
                    <span>Generar Factura Proforma</span>
                  </LuxuryButton>
                </div>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
    <InvoiceModal
      isOpen={Boolean(proformaInvoice)}
      onClose={() => setProformaInvoice(null)}
      invoice={proformaInvoice}
    />
    </>
  );
}
