import { formatPrice } from '../services/watchService';

export function generateInvoiceNumber(type = 'official') {
  const year = new Date().getFullYear();
  const random = Math.floor(100000 + Math.random() * 900000);
  const prefix = type === 'proforma' ? 'PRO' : 'FAC';
  return `${prefix}-${year}-${random}`;
}

export function formatInvoiceDate(date = new Date()) {
  return new Intl.DateTimeFormat('es-ES', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

export function buildInvoiceHtml(invoice) {
  const isPaid = invoice.status === 'paid';
  const logoUrl = `${window.location.origin}/logo.png`;
  const rowsHtml = invoice.items
    .map(
      (item) => `
      <tr>
        <td>
          <div class="item-name">${escapeHtml(item.name)}</div>
          <div class="item-meta">${escapeHtml(item.collection)} · Ref. ${escapeHtml(item.reference)}</div>
          <div class="item-meta">${escapeHtml(item.material)}${item.movement ? ` · ${escapeHtml(item.movement)}` : ''}</div>
        </td>
        <td class="num">${item.quantity}</td>
        <td class="num">${escapeHtml(formatPrice(item.price))}</td>
        <td class="num strong">${escapeHtml(formatPrice(item.price * item.quantity))}</td>
      </tr>
    `
    )
    .join('');

  return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(isPaid ? 'Factura' : 'Factura Proforma')} ${escapeHtml(invoice.invoiceNumber)} — AUREGAN GENÈVE</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: 'Segoe UI', -apple-system, BlinkMacSystemFont, Roboto, Helvetica, Arial, sans-serif;
      background: #f4f4f6;
      color: #14161a;
      padding: 32px 20px;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    .sheet {
      max-width: 820px;
      margin: 0 auto;
      background: #ffffff;
      border: 1px solid #e2e5ea;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 12px 40px rgba(0, 0, 0, 0.08);
    }
    .header {
      background: #08090b;
      color: #f5f3ef;
      padding: 32px 36px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 24px;
    }
    .brand {
      display: flex;
      align-items: center;
      gap: 16px;
    }
    .brand img {
      width: 64px;
      height: 64px;
      object-fit: contain;
    }
    .brand-title {
      font-size: 22px;
      letter-spacing: 0.28em;
      font-weight: 400;
    }
    .brand-sub {
      font-size: 10px;
      letter-spacing: 0.3em;
      text-transform: uppercase;
      color: #c8cdd6;
      margin-top: 4px;
    }
    .doc-meta {
      text-align: right;
    }
    .badge {
      display: inline-block;
      font-size: 10px;
      letter-spacing: 0.22em;
      text-transform: uppercase;
      padding: 5px 12px;
      border-radius: 999px;
      font-weight: 600;
      margin-bottom: 8px;
      background: ${isPaid ? '#1d3b2a' : '#232730'};
      color: ${isPaid ? '#86efac' : '#c8cdd6'};
      border: 1px solid ${isPaid ? '#2f6a47' : '#3d4452'};
    }
    .doc-num {
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
      font-size: 15px;
      font-weight: 600;
      color: #ffffff;
    }
    .doc-date {
      font-size: 11px;
      color: #9ca3af;
      margin-top: 4px;
    }
    .body {
      padding: 32px 36px;
    }
    .parties {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 24px;
      padding-bottom: 24px;
      border-bottom: 1px solid #e5e7eb;
      margin-bottom: 24px;
    }
    .party-label {
      font-size: 10px;
      letter-spacing: 0.22em;
      text-transform: uppercase;
      color: #6b7280;
      margin-bottom: 8px;
      font-weight: 600;
    }
    .party-name {
      font-size: 15px;
      font-weight: 600;
      color: #111827;
      margin-bottom: 4px;
    }
    .party-line {
      font-size: 12px;
      color: #4b5563;
      line-height: 1.55;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 24px;
    }
    thead th {
      font-size: 10px;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      color: #6b7280;
      text-align: left;
      padding: 10px 8px;
      border-bottom: 2px solid #111827;
    }
    thead th.num, tbody td.num {
      text-align: right;
      white-space: nowrap;
    }
    tbody td {
      padding: 14px 8px;
      border-bottom: 1px solid #e5e7eb;
      vertical-align: top;
      font-size: 13px;
    }
    .item-name {
      font-size: 14px;
      font-weight: 600;
      color: #111827;
    }
    .item-meta {
      font-size: 11px;
      color: #6b7280;
      margin-top: 2px;
    }
    .strong {
      font-weight: 600;
      color: #111827;
    }
    .summary {
      display: flex;
      justify-content: flex-end;
      margin-top: 8px;
    }
    .summary-box {
      width: 320px;
    }
    .summary-row {
      display: flex;
      justify-content: space-between;
      font-size: 13px;
      color: #4b5563;
      padding: 6px 0;
    }
    .summary-total {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      border-top: 2px solid #111827;
      margin-top: 10px;
      padding-top: 12px;
      font-size: 18px;
      font-weight: 700;
      color: #08090b;
    }
    .footer-note {
      margin-top: 32px;
      padding-top: 20px;
      border-top: 1px solid #e5e7eb;
      font-size: 11px;
      color: #6b7280;
      line-height: 1.6;
      display: flex;
      justify-content: space-between;
      gap: 20px;
    }
    @media print {
      body { background: #ffffff; padding: 0; }
      .sheet { border: none; box-shadow: none; border-radius: 0; }
    }
  </style>
</head>
<body>
  <div class="sheet">
    <div class="header">
      <div class="brand">
        <img src="${logoUrl}" alt="Auregan Genève" />
        <div>
          <div class="brand-title">AUREGAN</div>
          <div class="brand-sub">GENÈVE · ALTA RELOJERÍA</div>
        </div>
      </div>
      <div class="doc-meta">
        <div class="badge">${isPaid ? 'Factura Oficial · Pagada' : 'Factura Proforma'}</div>
        <div class="doc-num">${escapeHtml(invoice.invoiceNumber)}</div>
        <div class="doc-date">${escapeHtml(invoice.issuedAt)}</div>
      </div>
    </div>

    <div class="body">
      <div class="parties">
        <div>
          <div class="party-label">Emisor</div>
          <div class="party-name">Maison Auregan Genève S.A.</div>
          <div class="party-line">Rue du Rhône 42, 1204 Ginebra, Suiza</div>
          <div class="party-line">ID Fiscal: CHE-189.420.260 IVA</div>
          <div class="party-line">concierge@auregan-geneve.ch</div>
        </div>
        <div>
          <div class="party-label">Coleccionista / Cliente</div>
          <div class="party-name">${escapeHtml(invoice.customerName || 'Cliente Privado (Por definir)')}</div>
          <div class="party-line">Correo: ${escapeHtml(invoice.customerEmail || 'Por confirmar en el pago')}</div>
          <div class="party-line">Entrega: ${escapeHtml(invoice.deliveryCity || 'Por confirmar')}</div>
          <div class="party-line">Método de pago: ${escapeHtml(invoice.paymentMethod || 'Por seleccionar')}</div>
        </div>
      </div>

      <table>
        <thead>
          <tr>
            <th>Descripción de la Pieza</th>
            <th class="num">Cant.</th>
            <th class="num">Precio Unit.</th>
            <th class="num">Importe</th>
          </tr>
        </thead>
        <tbody>
          ${rowsHtml}
        </tbody>
      </table>

      <div class="summary">
        <div class="summary-box">
          <div class="summary-row">
            <span>Subtotal (${invoice.totalItems} ${invoice.totalItems === 1 ? 'pieza' : 'piezas'})</span>
            <span>${escapeHtml(formatPrice(invoice.subtotal))}</span>
          </div>
          <div class="summary-row">
            <span>Envío Blindado Asegurado</span>
            <span>Cortesía ($0)</span>
          </div>
          <div class="summary-row">
            <span>Estuche de Presentación Ginebra</span>
            <span>Incluido</span>
          </div>
          <div class="summary-total">
            <span>Total</span>
            <span>${escapeHtml(formatPrice(invoice.total))}</span>
          </div>
        </div>
      </div>

      <div class="footer-note">
        <div>
          ${
            isPaid
              ? '<strong>Comprobante oficial de adquisición.</strong> Cada pieza incluye Garantía Internacional de Calibre por 10 años y certificado de autenticidad seriado.'
              : '<strong>Documento proforma informativo.</strong> Los precios y disponibilidad se confirman al completar el pago en el apartado de adquisición privada.'
          }
        </div>
        <div style="text-align:right; white-space:nowrap;">
          Maison Auregan Genève<br/>© ${new Date().getFullYear()}
        </div>
      </div>
    </div>
  </div>
</body>
</html>`;
}

export function printInvoice(invoice) {
  const html = buildInvoiceHtml(invoice);
  const printWindow = window.open('', '_blank', 'width=900,height=980');
  if (!printWindow) {
    downloadInvoiceHtml(invoice);
    return;
  }
  printWindow.document.open();
  printWindow.document.write(html);
  printWindow.document.close();
  printWindow.focus();
  setTimeout(() => {
    printWindow.print();
  }, 350);
}

export function downloadInvoiceHtml(invoice) {
  const html = buildInvoiceHtml(invoice);
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `Factura-AUREGAN-${invoice.invoiceNumber}.html`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
