import { motion, AnimatePresence } from 'framer-motion';
import { Check, X } from 'lucide-react';
import { useUIStore } from '../../store/useUIStore';

export function LuxuryToast() {
  const toast = useUIStore((state) => state.toast);
  const clearToast = useUIStore((state) => state.clearToast);
  const openCart = useUIStore((state) => state.openCart);

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          key={toast.id}
          initial={{ opacity: 0, y: 28, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 18, scale: 0.95 }}
          transition={{ type: 'spring', stiffness: 360, damping: 28 }}
          className="fixed bottom-6 right-6 z-50 w-[calc(100%-3rem)] max-w-[390px] rounded-2xl bg-[#0A0B0E]/92 backdrop-blur-2xl ring-1 ring-[#F5F3EF]/[0.09] shadow-[0_28px_80px_-14px_rgba(0,0,0,0.95)] overflow-hidden"
          role="status"
          aria-live="polite"
        >
          <div className="flex items-center gap-3.5 p-3.5 pr-3">
            {/* Miniatura del reloj con sello dorado de aprobado */}
            <div className="relative h-12 w-12 shrink-0">
              {toast.image ? (
                <div className="h-12 w-12 rounded-xl overflow-hidden bg-[#050608]">
                  <img
                    src={toast.image}
                    alt={toast.title}
                    className="h-full w-full object-cover"
                  />
                </div>
              ) : (
                <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-[#F3DFA8] via-[#D4AF6A] to-[#A67E38] flex items-center justify-center text-[#08090B]">
                  <Check className="h-5 w-5" strokeWidth={2.2} />
                </div>
              )}

              {toast.image && (
                <span className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br from-[#F3DFA8] to-[#C29B52] text-[#08090B] shadow-md ring-2 ring-[#0A0B0E]">
                  <Check className="h-3 w-3" strokeWidth={2.8} />
                </span>
              )}
            </div>

            {/* Texto editorial */}
            <div className="flex-1 min-w-0">
              <p className="font-mono text-[9px] uppercase tracking-[0.26em] text-[#D4AF6A]">
                En tu bolsa
              </p>
              <p className="font-display text-lg text-[#F5F3EF] leading-snug truncate">
                {toast.title}
              </p>
              {toast.subtitle && (
                <p className="text-[11px] font-light text-[#92949A] truncate">
                  {toast.subtitle}
                </p>
              )}
            </div>

            {/* Acciones */}
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => {
                  clearToast();
                  openCart();
                }}
                className="px-3.5 py-2 rounded-full bg-gradient-to-b from-[#F2F4F8] to-[#C8CDD6] hover:from-[#FFFFFF] hover:to-[#DCE0E8] text-[#08090B] font-mono text-[9px] font-semibold uppercase tracking-[0.2em] transition-all"
              >
                Ver Bolsa
              </button>
              <button
                type="button"
                onClick={clearToast}
                aria-label="Cerrar notificación"
                className="p-1.5 rounded-full text-[#92949A] hover:text-[#F5F3EF] hover:bg-[#F5F3EF]/[0.06] transition-colors"
              >
                <X className="h-3.5 w-3.5" strokeWidth={1.6} />
              </button>
            </div>
          </div>

          {/* Barra de duración dorada ultra sutil */}
          <motion.div
            initial={{ scaleX: 1 }}
            animate={{ scaleX: 0 }}
            transition={{ duration: 3.8, ease: 'linear' }}
            className="h-[2px] w-full origin-left bg-gradient-to-r from-[#A67E38] via-[#D4AF6A] to-[#F3DFA8] opacity-75"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
