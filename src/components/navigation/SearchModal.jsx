import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, ArrowUpRight } from 'lucide-react';
import { useUIStore } from '../../store/useUIStore';
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll';
import { searchWatches, formatPrice } from '../../services/watchService';

export function SearchModal() {
  const isOpen = useUIStore((state) => state.isSearchOpen);
  const closeSearch = useUIStore((state) => state.closeSearch);
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  useLockBodyScroll(isOpen);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) closeSearch();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, closeSearch]);

  const results = searchWatches(query);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 flex items-start justify-center bg-[#08090B]/88 backdrop-blur-xl px-4 pt-20 sm:pt-28"
          onClick={closeSearch}
          role="dialog"
          aria-modal="true"
          aria-label="Buscar relojes"
        >
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl rounded-2xl bg-[#111317] border border-[#F5F3EF]/10 shadow-2xl overflow-hidden"
          >
            {/* Barra de búsqueda */}
            <div className="flex items-center gap-4 px-6 py-5 border-b border-[#F5F3EF]/10">
              <Search className="h-5 w-5 text-[#C8CDD6] shrink-0" strokeWidth={1.5} />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar por modelo, calibre, material o colección..."
                className="w-full bg-transparent text-base sm:text-lg font-light text-[#F5F3EF] placeholder:text-[#92949A]/70 focus:outline-none"
              />
              <button
                type="button"
                onClick={closeSearch}
                aria-label="Cerrar búsqueda"
                className="p-1.5 text-[#92949A] hover:text-[#F5F3EF] transition-colors"
              >
                <X className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </div>

            {/* Resultados */}
            <div className="max-h-[60vh] overflow-y-auto p-4 sm:p-6">
              <div className="flex items-center justify-between mb-4 px-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#92949A]">
                  {query.trim() ? `Resultados (${results.length})` : 'Piezas Insignia'}
                </span>
                <span className="hidden sm:inline font-mono text-[10px] text-[#92949A]/60">
                  ESC PARA CERRAR
                </span>
              </div>

              {results.length === 0 ? (
                <div className="py-12 text-center">
                  <p className="font-display text-2xl text-[#F5F3EF]">
                    No encontramos relojes para “{query}”
                  </p>
                  <p className="mt-2 text-xs text-[#92949A]">
                    Prueba buscando Tourbillon, Titanio, Meteorito o Cronógrafo.
                  </p>
                </div>
              ) : (
                <div className="space-y-2">
                  {results.map((watch) => (
                    <Link
                      key={watch.id}
                      to={`/watches/${watch.slug}`}
                      onClick={closeSearch}
                      className="group flex items-center gap-4 p-3 rounded-xl hover:bg-[#15171B] border border-transparent hover:border-[#C8CDD6]/25 transition-all duration-300"
                    >
                      <div className="h-16 w-16 shrink-0 rounded-lg bg-[#08090B] overflow-hidden flex items-center justify-center">
                        <img
                          src={watch.image}
                          alt={watch.name}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#C8CDD6]">
                          {watch.collectionName} · {watch.reference}
                        </p>
                        <h4 className="font-display text-xl text-[#F5F3EF] truncate group-hover:text-[#E5E9F0] transition-colors">
                          {watch.name}
                        </h4>
                        <p className="text-xs text-[#92949A] truncate">
                          {watch.material} — {watch.movement}
                        </p>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="font-mono text-xs text-[#F5F3EF]">
                          {formatPrice(watch.price)}
                        </p>
                        <ArrowUpRight className="ml-auto mt-1 h-4 w-4 text-[#92949A] group-hover:text-[#C8CDD6] transition-colors" />
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
