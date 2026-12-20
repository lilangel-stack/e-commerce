import { Printer, Download, ShieldCheck, CheckCircle2, FileText } from 'lucide-react';
import { formatPrice } from '../../services/watchService';
import { printInvoice, downloadInvoiceHtml } from '../../utils/invoiceGenerator';
import { LuxuryButton } from '../ui/LuxuryButton';

export function InvoiceDocument({ invoice, compact = false }) {
  if (!invoice) return null;

  const isPaid = invoice.status === 'paid';

  return (
    <div className="rounded-2xl border border-[#F5F3EF]/12 bg-[#0D0F13] overflow-hidden shadow-2xl text-left">
      {/* Encabezado de Factura */}
      <div className="bg-[#08090B] px-6 sm:px-8 py-6 border-b border-[#F5F3EF]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div className="flex items-center gap-3.5">
          <img
            src="/logo.png"
            alt="Logo de Auregan Genève"
            className="h-12 w-12 sm:h-14 sm:w-14 object-contain shrink-0"
          />
          <div>
            <p className="font-display text-xl sm:text-2xl tracking-[0.26em] text-[#F5F3EF] leading-none">
              AUREGAN
            </p>
            <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.3em] text-[#C8CDD6]/80">
              Maison Relojera · Ginebra
            </p>
          </div>
        </div>

        <div className="sm:text-right">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-[0.22em] border ${
              isPaid
                ? 'bg-emerald-500/10 text-emerald-300 border-emerald-400/30'
                : 'bg-[#C8CDD6]/10 text-[#C8CDD6] border-[#C8CDD6]/25'
            }`}
          >
            {isPaid ? (
              <CheckCircle2 className="h-3.5 w-3.5" strokeWidth={1.6} />
            ) : (
              <FileText className="h-3.5 w-3.5" strokeWidth={1.6} />
            )}
            <span>{isPaid ? 'Factura Oficial · Pagada' : 'Factura Proforma'}</span>
          </span>
          <p className="mt-2 font-mono text-sm text-[#F5F3EF] tracking-wider">
            {invoice.invoiceNumber}
          </p>
          <p className="mt-0.5 font-mono text-[11px] text-[#92949A]">{invoice.issuedAt}</p>
        </div>
      </div>

      {/* Datos Emisor y Cliente */}
      <div className={`px-6 sm:px-8 ${compact ? 'py-5' : 'py-6'} space-y-6`}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pb-6 border-b border-[#F5F3EF]/[0.08]">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#92949A] mb-2">
              Emisor
            </p>
            <p className="text-sm font-medium text-[#F5F3EF]">Maison Auregan Genève S.A.</p>
            <p className="mt-1 text-xs text-[#92949A] leading-relaxed">
              Rue du Rhône 42 · 1204 Ginebra, Suiza
              <br />
              ID Fiscal: CHE-189.420.260 IVA
              <br />
              concierge@auregan-geneve.ch
            </p>
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#92949A] mb-2">
              Coleccionista / Cliente
            </p>
            <p className="text-sm font-medium text-[#F5F3EF]">
              {invoice.customerName?.trim() || 'Cliente Privado (Por definir)'}
            </p>
            <p className="mt-1 text-xs text-[#92949A] leading-relaxed">
              Correo: {invoice.customerEmail?.trim() || 'Por confirmar en el pago'}
              <br />
              Entrega: {invoice.deliveryCity?.trim() || 'Por confirmar'}
              <br />
              Método de pago: {invoice.paymentMethod || 'Por seleccionar'}
            </p>
          </div>
        </div>

        {/* Detalle de piezas */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#F5F3EF]/12 font-mono text-[10px] uppercase tracking-[0.22em] text-[#92949A]">
                <th className="pb-3 pr-4 font-normal">Pieza</th>
                <th className="pb-3 px-3 text-right font-normal">Cant.</th>
                <th className="pb-3 px-3 text-right font-normal">Unitario</th>
                <th className="pb-3 pl-3 text-right font-normal">Importe</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F5F3EF]/[0.06] text-xs sm:text-sm">
              {invoice.items.map((item) => (
                <tr key={item.id}>
                  <td className="py-3.5 pr-4">
                    <p className="font-display text-base sm:text-lg text-[#F5F3EF] leading-snug">
                      {item.name}
                    </p>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#C8CDD6]/80 mt-0.5">
                      {item.collection} · {item.reference}
                    </p>
                  </td>
                  <td className="py-3.5 px-3 text-right font-mono text-[#F5F3EF] align-top">
                    {item.quantity}
                  </td>
                  <td className="py-3.5 px-3 text-right font-mono text-[#92949A] whitespace-nowrap align-top">
                    {formatPrice(item.price)}
                  </td>
                  <td className="py-3.5 pl-3 text-right font-mono text-[#F5F3EF] whitespace-nowrap align-top">
                    {formatPrice(item.price * item.quantity)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Totales */}
        <div className="pt-4 border-t border-[#F5F3EF]/10 flex flex-col sm:items-end">
          <div className="w-full sm:w-80 space-y-2 text-xs sm:text-sm">
            <div className="flex justify-between text-[#92949A]">
              <span>
                Subtotal ({invoice.totalItems}{' '}
                {invoice.totalItems === 1 ? 'pieza' : 'piezas'})
              </span>
              <span className="font-mono text-[#F5F3EF]">{formatPrice(invoice.subtotal)}</span>
            </div>
            <div className="flex justify-between text-[#92949A]">
              <span>Envío Blindado Asegurado</span>
              <span className="font-mono text-[#C8CDD6] uppercase text-[11px] tracking-wider">
                Cortesía ($0)
              </span>
            </div>
            <div className="flex justify-between text-[#92949A]">
              <span>Estuche de Presentación</span>
              <span className="font-mono text-[#F5F3EF] uppercase text-[11px] tracking-wider">
                Incluido
              </span>
            </div>
            <div className="pt-3 mt-2 border-t border-[#F5F3EF]/12 flex justify-between items-baseline">
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#F5F3EF]">
                Total
              </span>
              <span className="font-display text-2xl sm:text-3xl text-[#F5F3EF]">
                {formatPrice(invoice.total)}
              </span>
            </div>
          </div>
        </div>

        {/* Nota y acciones */}
        <div className="pt-5 border-t border-[#F5F3EF]/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-2.5 text-[11px] text-[#92949A] max-w-md">
            <ShieldCheck className="h-4 w-4 text-[#C8CDD6] shrink-0 mt-0.5" strokeWidth={1.4} />
            <span>
              {isPaid
                ? 'Factura oficial registrada. Incluye Garantía Internacional de Calibre por 10 años y certificado de autenticidad.'
                : 'Factura proforma generada para tu selección actual. La factura oficial se emite al confirmar el pago.'}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <LuxuryButton
              type="button"
              variant="outline"
              size="sm"
              className="rounded-full"
              onClick={() => downloadInvoiceHtml(invoice)}
            >
              <Download className="h-3.5 w-3.5" strokeWidth={1.6} />
              <span>Descargar</span>
            </LuxuryButton>
            <LuxuryButton
              type="button"
              variant="primary"
              size="sm"
              className="rounded-full"
              onClick={() => printInvoice(invoice)}
            >
              <Printer className="h-3.5 w-3.5" strokeWidth={1.6} />
              <span>Imprimir / PDF</span>
            </LuxuryButton>
          </div>
        </div>
      </div>
    </div>
  );
}
