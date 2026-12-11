import { useState } from 'react';

const WATCH_BRANDS = [
  {
    id: 'rolex',
    name: 'ROLEX',
    hoverColor: '#1E824C',
    render: () => (
      <div className="flex items-center gap-2">
        <svg viewBox="0 0 36 28" className="h-4 w-5 shrink-0" fill="currentColor" aria-hidden="true">
          <circle cx="5" cy="7" r="2" />
          <circle cx="11.5" cy="4" r="2" />
          <circle cx="18" cy="2.5" r="2.2" />
          <circle cx="24.5" cy="4" r="2" />
          <circle cx="31" cy="7" r="2" />
          <path d="M5 10l4.5 11h17L31 10l-5.5 7.5L24 7l-3.5 9.5L18 5.5l-2.5 11L12 7l-1.5 10.5L5 10z" />
          <ellipse cx="18" cy="24" rx="8.5" ry="2.2" />
        </svg>
        <span className="font-display text-base sm:text-lg tracking-[0.26em] font-medium">
          ROLEX
        </span>
      </div>
    ),
  },
  {
    id: 'audemars-piguet',
    name: 'AUDEMARS PIGUET',
    hoverColor: '#D4AF6A',
    render: () => (
      <div className="flex items-center gap-2">
        <svg viewBox="0 0 32 32" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
          <polygon points="16,2 28,9 28,23 16,30 4,23 4,9" />
          <text x="16" y="20" textAnchor="middle" fill="currentColor" stroke="none" fontSize="10" fontFamily="Georgia, serif" letterSpacing="0.5">
            AP
          </text>
        </svg>
        <span className="font-display text-sm sm:text-base tracking-[0.22em] font-normal">
          AUDEMARS PIGUET
        </span>
      </div>
    ),
  },
  {
    id: 'patek-philippe',
    name: 'PATEK PHILIPPE',
    hoverColor: '#C9A461',
    render: () => (
      <div className="flex items-center gap-2">
        <svg viewBox="0 0 28 28" className="h-4 w-4 shrink-0" fill="currentColor" aria-hidden="true">
          <path d="M14 2l2.2 6.8-2.2 1.8-2.2-1.8L14 2zm0 24l-2.2-6.8 2.2-1.8 2.2 1.8L14 26zM2 14l6.8-2.2 1.8 2.2-1.8 2.2L2 14zm24 0l-6.8 2.2-1.8-2.2 1.8-2.2L26 14z" />
          <circle cx="14" cy="14" r="2.2" />
        </svg>
        <span className="font-display text-sm sm:text-base tracking-[0.22em] font-normal">
          PATEK PHILIPPE
        </span>
      </div>
    ),
  },
  {
    id: 'richard-mille',
    name: 'RICHARD MILLE',
    hoverColor: '#E03A3E',
    render: () => (
      <div className="flex items-center gap-2">
        <svg viewBox="0 0 26 32" className="h-4 w-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M6 3h14c2.8 4.2 3.8 8.8 3.8 13s-1 8.8-3.8 13H6C3.2 24.8 2.2 20.2 2.2 16S3.2 7.2 6 3z" />
          <circle cx="13" cy="16" r="4" />
        </svg>
        <span className="font-hero text-xs sm:text-sm tracking-[0.28em] font-medium">
          RICHARD MILLE
        </span>
      </div>
    ),
  },
  {
    id: 'omega',
    name: 'OMEGA',
    hoverColor: '#D62839',
    render: () => (
      <div className="flex items-center gap-2">
        <svg viewBox="0 0 28 28" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
          <path d="M5 22h5.2c-2.6-2-4.2-4.8-4.2-8 0-5 3.6-9 8-9s8 4 8 9c0 3.2-1.6 6-4.2 8H23" />
        </svg>
        <span className="font-hero text-sm sm:text-base tracking-[0.3em] font-normal">
          OMEGA
        </span>
      </div>
    ),
  },
  {
    id: 'hublot',
    name: 'HUBLOT',
    hoverColor: '#E5A93C',
    render: () => (
      <div className="flex items-center gap-2">
        <svg viewBox="0 0 28 28" className="h-4 w-4 shrink-0" fill="currentColor" aria-hidden="true">
          <path d="M5 4h5v8h8V4h5v20h-5v-8h-8v8H5V4z" />
        </svg>
        <span className="font-hero text-sm sm:text-base tracking-[0.28em] font-semibold">
          HUBLOT
        </span>
      </div>
    ),
  },
  {
    id: 'vacheron-constantin',
    name: 'VACHERON CONSTANTIN',
    hoverColor: '#D99B78',
    render: () => (
      <div className="flex items-center gap-2">
        <svg viewBox="0 0 28 28" className="h-4 w-4 shrink-0" fill="currentColor" aria-hidden="true">
          <path d="M14 2l3.4 8.6L26 14l-8.6 3.4L14 26l-3.4-8.6L2 14l8.6-3.4L14 2z" />
        </svg>
        <span className="font-display text-sm sm:text-base tracking-[0.2em] font-normal">
          VACHERON CONSTANTIN
        </span>
      </div>
    ),
  },
  {
    id: 'cartier',
    name: 'CARTIER',
    hoverColor: '#C92A3E',
    render: () => (
      <div className="flex items-center gap-2">
        <svg viewBox="0 0 28 28" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
          <rect x="4" y="6" width="20" height="16" rx="3" />
          <line x1="14" y1="14" x2="14" y2="10" />
          <line x1="14" y1="14" x2="18" y2="14" />
        </svg>
        <span className="font-display italic text-base sm:text-lg tracking-[0.14em] font-medium">
          Cartier
        </span>
      </div>
    ),
  },
];

const SECOND_ROW_BRANDS = [...WATCH_BRANDS.slice(4), ...WATCH_BRANDS.slice(0, 4)];

function BrandLogoItem({ brand }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ color: hovered ? brand.hoverColor : '#F5F3EF' }}
      className="flex items-center shrink-0 px-6 sm:px-9 py-1.5 cursor-pointer select-none transition-all duration-300 ease-out opacity-75 hover:opacity-100 hover:scale-[1.06]"
      aria-label={brand.name}
    >
      {brand.render()}
    </div>
  );
}

function MarqueeRow({ brands, direction }) {
  const dirClass = direction === 'right' ? 'marquee-right' : 'marquee-left';

  return (
    <div className={`marquee-track ${dirClass} items-center`}>
      <div className="flex items-center shrink-0">
        {brands.map((brand) => (
          <BrandLogoItem key={`${direction}-a-${brand.id}`} brand={brand} />
        ))}
      </div>
      <div className="flex items-center shrink-0" aria-hidden="true">
        {brands.map((brand) => (
          <BrandLogoItem key={`${direction}-b-${brand.id}`} brand={brand} />
        ))}
      </div>
    </div>
  );
}

export function BrandMarqueeSection() {
  return (
    <section
      aria-label="Casas de Alta Relojería"
      className="relative py-5 sm:py-6 bg-[#08090B] overflow-hidden"
    >
      {/* Desvanecido lateral izquierdo y derecho hacia negro obsidiana */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-36 z-10 bg-gradient-to-r from-[#08090B] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-36 z-10 bg-gradient-to-l from-[#08090B] to-transparent"
      />

      {/* Dos pistas opuestas (derecha→izquierda e izquierda→derecha) que se pausan al hacer hover */}
      <div className="marquee-wrapper w-full overflow-hidden space-y-2">
        <MarqueeRow brands={WATCH_BRANDS} direction="left" />
        <MarqueeRow brands={SECOND_ROW_BRANDS} direction="right" />
      </div>
    </section>
  );
}
