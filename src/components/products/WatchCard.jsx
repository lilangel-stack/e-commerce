import { memo, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Plus } from 'lucide-react';
import { formatPrice } from '../../services/watchService';
import { useCartStore } from '../../store/useCartStore';
import { useUIStore } from '../../store/useUIStore';
import { navigateWithWatchTransition } from '../../utils/viewTransitionNavigate';

export const WatchCard = memo(function WatchCard({ watch, index = 0 }) {
  const navigate = useNavigate();
  const imageRef = useRef(null);

  const addItem = useCartStore((state) => state.addItem);
  const showToast = useUIStore((state) => state.showToast);
  const setCursorLabel = useUIStore((state) => state.setCursorLabel);

  const handleCardNavigate = () => {
    setCursorLabel(null);
    navigateWithWatchTransition({
      navigate,
      to: `/watches/${watch.slug}`,
      sourceEl: imageRef.current,
    });
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleCardNavigate();
    }
  };

  const handleQuickAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(watch, 1);
    showToast(watch.name, `${formatPrice(watch.price)} · Envío Asegurado`, watch.image);
  };

  return (
    <motion.article
      role="link"
      tabIndex={0}
      aria-label={`Ver ${watch.name}`}
      onClick={handleCardNavigate}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setCursorLabel('Ver')}
      onMouseLeave={() => setCursorLabel(null)}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.72,
        delay: Math.min(index * 0.08, 0.32),
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group relative flex flex-col rounded-2xl bg-gradient-to-b from-[#13151A] via-[#0E1014] to-[#0B0C0F] transition-all duration-700 overflow-hidden shadow-luxury-card md:cursor-none cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C8CDD6]"
    >
      {/* Compact Refined Image Showcase Stage */}
      <div className="relative block aspect-[4/4.2] w-full overflow-hidden bg-[#08090B]">
        {/* Ambient spotlight halo behind the timepiece */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-45 group-hover:opacity-90 transition-opacity duration-700"
          style={{
            background:
              'radial-gradient(circle at 50% 45%, rgba(200,205,214,0.18) 0%, rgba(21,23,27,0.12) 45%, rgba(8,9,11,0) 75%)',
          }}
        />

        {/* Badge & Quick-add micro-button */}
        <div className="absolute top-3.5 left-3.5 right-3.5 z-20 flex items-center justify-between">
          <span className="px-2.5 py-1 bg-[#08090B]/75 backdrop-blur-md border border-[#F5F3EF]/10 font-mono text-[9px] uppercase tracking-[0.22em] text-[#C8CDD6]">
            {watch.collectionName}
          </span>

          <button
            type="button"
            onClick={handleQuickAdd}
            onMouseEnter={(e) => {
              e.stopPropagation();
              setCursorLabel(null);
            }}
            onMouseLeave={() => setCursorLabel('Ver')}
            title={`Agregar rápido ${watch.name} a la bolsa`}
            aria-label={`Agregar rápido ${watch.name} a la bolsa`}
            className="h-8 w-8 rounded-full bg-[#08090B]/80 backdrop-blur-md border border-[#F5F3EF]/15 text-[#F5F3EF] flex items-center justify-center opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 hover:border-[#C8CDD6] hover:bg-[#C8CDD6] hover:text-[#08090B] transition-all duration-300 cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" strokeWidth={1.7} />
          </button>
        </div>

        {/* High-res studio timepiece photograph with shared View Transition anchor */}
        <img
          ref={imageRef}
          data-vt-watch-source
          src={watch.image}
          alt={`${watch.name} — ${watch.material}`}
          loading="lazy"
          decoding="async"
          className="relative z-10 h-full w-full object-cover object-center transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
        />

        {/* Smooth bottom gradient melt into card details */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 z-10 bg-gradient-to-t from-[#0D0F13] via-[#0D0F13]/50 to-transparent"
        />
      </div>

      {/* Timepiece Details */}
      <div className="relative z-20 flex-1 flex flex-col justify-between p-5 pt-3.5">
        <div>
          <div className="flex items-baseline justify-between gap-2.5">
            <h3 className="font-display text-xl sm:text-[23px] font-light text-[#F5F3EF] group-hover:text-[#F2F4F8] transition-colors duration-300 leading-snug">
              {watch.name}
            </h3>
            <span className="font-mono text-[13px] text-[#C8CDD6] shrink-0">
              {formatPrice(watch.price)}
            </span>
          </div>

          <div className="mt-3 pt-3 border-t border-[#F5F3EF]/[0.07] space-y-1 text-[11px] font-light">
            <div className="flex items-center justify-between gap-3">
              <span className="text-[#92949A] uppercase tracking-[0.14em] text-[9px]">
                Material
              </span>
              <span className="text-[#F5F3EF]/85 text-right truncate">{watch.material}</span>
            </div>
            <div className="flex items-center justify-between gap-3">
              <span className="text-[#92949A] uppercase tracking-[0.14em] text-[9px]">
                Movimiento
              </span>
              <span className="text-[#F5F3EF]/85 text-right truncate">{watch.movement}</span>
            </div>
          </div>
        </div>

        <div className="mt-4">
          <div className="inline-flex w-full items-center justify-between px-4 py-2.5 rounded-xl border border-[#F5F3EF]/12 bg-[#15171B]/60 text-[10px] uppercase tracking-[0.24em] text-[#F5F3EF] group-hover:border-[#C8CDD6]/60 group-hover:bg-[#C8CDD6]/10 group-hover:text-[#E5E9F0] transition-all duration-300">
            <span>Ver Detalles</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              strokeWidth={1.5}
            />
          </div>
        </div>
      </div>
    </motion.article>
  );
});
