import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  ShieldCheck,
  Lock,
  CheckCircle2,
  ArrowLeft,
  FileText,
  CreditCard,
} from 'lucide-react';
import { useCartStore } from '../../store/useCartStore';
import { formatPrice } from '../../services/watchService';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { PageTransition } from '../../components/animations/PageTransition';
import { LuxuryButton } from '../../components/ui/LuxuryButton';
import { InvoiceDocument } from '../../components/cart/InvoiceDocument';
import { InvoiceModal } from '../../components/cart/InvoiceModal';
import { generateInvoiceNumber, formatInvoiceDate } from '../../utils/invoiceGenerator';

const PAYMENT_METHODS = [
  'Tarjeta de Crédito / Débito',
  'Transferencia Bancaria Suiza',
  'Pago en Boutique Ginebra',
];

export function CartPage() {
  useDocumentTitle(
    'Bolsa de Adquisición',
    'Revisa tus piezas seleccionadas de Maison Auregan Genève.'
  );

  const items = useCartStore((state) => state.items);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const clearCart = useCartStore((state) => state.clearCart);

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  const [collectorName, setCollectorName] = useState('');
  const [collectorEmail, setCollectorEmail] = useState('');
  const [deliveryCity, setDeliveryCity] = useState('');
  const [paymentMethod, setPaymentMethod] = useState(PAYMENT_METHODS[0]);
  const [proformaInvoice, setProformaInvoice] = useState(null);
  const [paidInvoice, setPaidInvoice] = useState(null);

  const handleOpenProforma = () => {
    setProformaInvoice({
      invoiceNumber: generateInvoiceNumber('proforma'),
      issuedAt: formatInvoiceDate(new Date()),
      status: 'proforma',
      items: [...items],
      totalItems,
      subtotal,
      total: subtotal,
      customerName: collectorName,
      customerEmail: collectorEmail,
      deliveryCity,
      paymentMethod,
    });
  };

  const handleCheckout = (e) => {
    e.preventDefault();
    if (!collectorName.trim() || !collectorEmail.trim()) return;
    const invoice = {
      invoiceNumber: generateInvoiceNumber('official'),
      issuedAt: formatInvoiceDate(new Date()),
      status: 'paid',
      items: [...items],
      totalItems,
      subtotal,
      total: subtotal,
      customerName: collectorName.trim(),
      customerEmail: collectorEmail.trim(),
      deliveryCity: deliveryCity.trim() || 'Ginebra / Entrega Privada',
      paymentMethod,
    };
    setPaidInvoice(invoice);
    setProformaInvoice(null);
    clearCart();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <PageTransition>
      <section className="min-h-screen pt-32 sm:pt-40 pb-24 bg-[#08090B]">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="mb-12">
            <Link
              to="/watches"
              className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.24em] text-[#92949A] hover:text-[#C8CDD6] transition-colors mb-5"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Seguir Explorando</span>
            </Link>

            <h1 className="font-display text-5xl sm:text-6xl font-light text-[#F5F3EF]">
              Bolsa de Adquisición Privada
            </h1>
          </div>

          {paidInvoice ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-4xl mx-auto space-y-8"
            >
              <div className="p-8 sm:p-10 rounded-2xl bg-[#101216] border border-[#F5F3EF]/10 text-center">
                <CheckCircle2
                  className="mx-auto h-11 w-11 text-emerald-300 mb-4"
                  strokeWidth={1.3}
                />
                <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-[#C8CDD6]">
                  Pago Confirmado · {paidInvoice.invoiceNumber}
                </p>
                <h2 className="mt-3 font-display text-4xl font-light text-[#F5F3EF]">
                  Gracias, {paidInvoice.customerName}
                </h2>
                <p className="mt-3 text-sm font-light text-[#92949A] leading-relaxed max-w-xl mx-auto">
                  Tu adquisición de {paidInvoice.totalItems}{' '}
                  {paidInvoice.totalItems === 1 ? 'pieza' : 'piezas'} por un total de{' '}
                  <span className="text-[#F5F3EF] font-mono">
                    {formatPrice(paidInvoice.total)}
                  </span>{' '}
                  ha sido registrada y tu factura oficial fue generada abajo. Copia enviada a{' '}
                  <span className="text-[#C8CDD6]">{paidInvoice.customerEmail}</span>.
                </p>
              </div>

              <InvoiceDocument invoice={paidInvoice} />

              <div className="flex justify-center pt-2">
                <Link to="/watches">
                  <LuxuryButton variant="outline" className="rounded-full">
                    Volver a los Relojes
                  </LuxuryButton>
                </Link>
              </div>
            </motion.div>
          ) : items.length === 0 ? (
            <div className="py-24 px-6 rounded-2xl bg-[#0D0F13] text-center">
              <div className="mx-auto h-20 w-20 rounded-full border border-[#C8CDD6]/25 bg-[#15171B]/60 flex items-center justify-center mb-6">
                <ShoppingBag className="h-7 w-7 text-[#C8CDD6]" strokeWidth={1.3} />
              </div>
              <h2 className="font-display text-4xl font-light text-[#F5F3EF]">
                Tu Selección Está Vacía
              </h2>
              <p className="mt-3 max-w-md mx-auto text-sm font-light text-[#92949A]">
                Descubre nuestras obras maestras en Automáticos, Esqueleto, Tourbillon, Cronógrafo y Ediciones Limitadas.
              </p>
              <div className="mt-8">
                <Link to="/watches">
                  <LuxuryButton variant="primary" className="rounded-full">
                    Explorar Relojes
                  </LuxuryButton>
                </Link>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              {/* Izquierda: Artículos */}
              <div className="lg:col-span-7 space-y-5">
                <div className="flex items-center justify-between pb-4 border-b border-[#F5F3EF]/[0.08]">
                  <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#92949A]">
                    {totalItems}{' '}
                    {totalItems === 1 ? 'Pieza Seleccionada' : 'Piezas Seleccionadas'}
                  </span>
                  <button
                    type="button"
                    onClick={clearCart}
                    className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#92949A] hover:text-red-400 transition-colors"
                  >
                    Vaciar Selección
                  </button>
                </div>

                <AnimatePresence initial={false}>
                  {items.map((item) => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: -24 }}
                      className="flex flex-col sm:flex-row gap-6 p-6 rounded-2xl bg-[#101216]"
                    >
                      <Link
                        to={`/watches/${item.slug}`}
                        className="h-36 sm:h-36 sm:w-32 shrink-0 rounded-xl bg-[#08090B] overflow-hidden"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-full w-full object-cover hover:scale-105 transition-transform duration-500"
                        />
                      </Link>

                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-4">
                            <div>
                              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#C8CDD6]">
                                {item.collection} · {item.reference}
                              </p>
                              <Link
                                to={`/watches/${item.slug}`}
                                className="font-display text-2xl sm:text-3xl font-light text-[#F5F3EF] hover:text-[#E5E9F0] transition-colors mt-1 block"
                              >
                                {item.name}
                              </Link>
                            </div>
                            <button
                              type="button"
                              onClick={() => removeItem(item.id)}
                              aria-label={`Eliminar ${item.name}`}
                              className="p-1.5 text-[#92949A] hover:text-red-400 transition-colors"
                            >
                              <Trash2 className="h-4 w-4" strokeWidth={1.5} />
                            </button>
                          </div>
                          <p className="mt-2 text-xs text-[#92949A]">
                            {item.material} · {item.movement}
                          </p>
                        </div>

                        <div className="mt-6 flex items-center justify-between pt-4 border-t border-[#F5F3EF]/[0.06]">
                          <div className="inline-flex items-center rounded-full border border-[#F5F3EF]/15 bg-[#08090B] overflow-hidden">
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              aria-label="Reducir cantidad"
                              className="px-3 py-2 text-[#92949A] hover:text-[#F5F3EF]"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="px-4 font-mono text-xs text-[#F5F3EF]">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              aria-label="Aumentar cantidad"
                              className="px-3 py-2 text-[#92949A] hover:text-[#F5F3EF]"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>

                          <div className="text-right">
                            <p className="font-mono text-base text-[#F5F3EF]">
                              {formatPrice(item.price * item.quantity)}
                            </p>
                            {item.quantity > 1 && (
                              <p className="font-mono text-[10px] text-[#92949A]">
                                {formatPrice(item.price)} c/u
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              {/* Derecha: Resumen y reserva */}
              <aside className="lg:col-span-5 lg:sticky lg:top-28 rounded-2xl bg-[#101216] p-7 sm:p-9 space-y-6">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#C8CDD6]">
                    Resumen del Pedido
                  </p>
                  <h2 className="mt-1 font-display text-3xl font-light text-[#F5F3EF]">
                    Asignación de Ginebra
                  </h2>
                </div>

                <div className="space-y-3 text-sm border-y border-[#F5F3EF]/[0.08] py-5">
                  <div className="flex justify-between text-[#92949A]">
                    <span>Subtotal</span>
                    <span className="font-mono text-[#F5F3EF]">{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-[#92949A]">
                    <span>Envío Blindado Asegurado</span>
                    <span className="font-mono text-[#C8CDD6] uppercase text-xs tracking-wider">
                      Cortesía
                    </span>
                  </div>
                  <div className="flex justify-between text-[#92949A]">
                    <span>Estuche de Presentación Ginebra</span>
                    <span className="font-mono text-[#F5F3EF] text-xs uppercase tracking-wider">
                      Incluido
                    </span>
                  </div>
                  <div className="pt-4 border-t border-[#F5F3EF]/[0.08] flex justify-between items-baseline">
                    <span className="uppercase tracking-[0.2em] text-xs text-[#F5F3EF]">
                      Total
                    </span>
                    <span className="font-display text-3xl text-[#E5E9F0]">
                      {formatPrice(subtotal)}
                    </span>
                  </div>
                </div>

                <form onSubmit={handleCheckout} className="space-y-4">
                  <div>
                    <label
                      htmlFor="collector-name"
                      className="block font-mono text-[10px] uppercase tracking-[0.22em] text-[#92949A] mb-1.5"
                    >
                      Nombre Completo del Coleccionista
                    </label>
                    <input
                      id="collector-name"
                      type="text"
                      required
                      value={collectorName}
                      onChange={(e) => setCollectorName(e.target.value)}
                      placeholder="Alejandro Laurent"
                      className="w-full rounded-xl bg-[#08090B] border border-[#F5F3EF]/12 px-4 py-3 text-sm text-[#F5F3EF] placeholder:text-[#92949A]/45 focus:border-[#C8CDD6] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="collector-email"
                      className="block font-mono text-[10px] uppercase tracking-[0.22em] text-[#92949A] mb-1.5"
                    >
                      Correo Electrónico Privado
                    </label>
                    <input
                      id="collector-email"
                      type="email"
                      required
                      value={collectorEmail}
                      onChange={(e) => setCollectorEmail(e.target.value)}
                      placeholder="alejandro@atelier.ch"
                      className="w-full rounded-xl bg-[#08090B] border border-[#F5F3EF]/12 px-4 py-3 text-sm text-[#F5F3EF] placeholder:text-[#92949A]/45 focus:border-[#C8CDD6] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="delivery-city"
                      className="block font-mono text-[10px] uppercase tracking-[0.22em] text-[#92949A] mb-1.5"
                    >
                      Ciudad de Entrega
                    </label>
                    <input
                      id="delivery-city"
                      type="text"
                      value={deliveryCity}
                      onChange={(e) => setDeliveryCity(e.target.value)}
                      placeholder="Madrid, Ciudad de México, Bogotá, Ginebra..."
                      className="w-full rounded-xl bg-[#08090B] border border-[#F5F3EF]/12 px-4 py-3 text-sm text-[#F5F3EF] placeholder:text-[#92949A]/45 focus:border-[#C8CDD6] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="payment-method"
                      className="block font-mono text-[10px] uppercase tracking-[0.22em] text-[#92949A] mb-1.5"
                    >
                      Método de Pago
                    </label>
                    <div className="relative">
                      <CreditCard className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#92949A]" strokeWidth={1.5} />
                      <select
                        id="payment-method"
                        value={paymentMethod}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                        className="w-full appearance-none rounded-xl bg-[#08090B] border border-[#F5F3EF]/12 pl-10 pr-4 py-3 text-sm text-[#F5F3EF] focus:border-[#C8CDD6] focus:outline-none"
                      >
                        {PAYMENT_METHODS.map((method) => (
                          <option key={method} value={method} className="bg-[#08090B] text-[#F5F3EF]">
                            {method}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2.5 pt-2">
                    <LuxuryButton
                      type="submit"
                      variant="primary"
                      size="lg"
                      className="w-full rounded-full"
                    >
                      <Lock className="h-3.5 w-3.5" strokeWidth={1.6} />
                      <span>Confirmar Pago y Generar Factura</span>
                    </LuxuryButton>

                    <LuxuryButton
                      type="button"
                      variant="outline"
                      size="md"
                      className="w-full rounded-full"
                      onClick={handleOpenProforma}
                    >
                      <FileText className="h-3.5 w-3.5" strokeWidth={1.6} />
                      <span>Ver Factura Proforma</span>
                    </LuxuryButton>
                  </div>
                </form>

                <div className="flex items-start gap-2.5 text-[11px] text-[#92949A]">
                  <ShieldCheck className="h-4 w-4 text-[#C8CDD6] shrink-0 mt-0.5" strokeWidth={1.4} />
                  <span>
                    Cada adquisición cuenta con nuestra Garantía Internacional de Calibre de Ginebra por 10 años y certificado de autenticidad seriado.
                  </span>
                </div>
              </aside>
            </div>
          )}
        </div>
      </section>

      <InvoiceModal
        isOpen={Boolean(proformaInvoice)}
        onClose={() => setProformaInvoice(null)}
        invoice={proformaInvoice}
      />
    </PageTransition>
  );
}
