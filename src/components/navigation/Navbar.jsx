import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, User, ShoppingBag, Menu, X, ArrowUpRight } from 'lucide-react';
import { TextRoll } from '../animations/TextRoll';
import { useScrollPosition } from '../../hooks/useScrollPosition';
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll';
import { useCartStore } from '../../store/useCartStore';
import { useUIStore } from '../../store/useUIStore';
import { COLLECTIONS } from '../../data/collections';

const NAV_LINKS = [
  { label: 'Inicio', to: '/' },
  { label: 'Relojes', to: '/watches' },
  { label: 'Nuestra Historia', to: '/our-story' },
];

export function Navbar() {
  const { scrolled, hidden } = useScrollPosition(24);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const totalItems = useCartStore((state) =>
    state.items.reduce((sum, item) => sum + item.quantity, 0)
  );
  const openCart = useUIStore((state) => state.openCart);
  const openSearch = useUIStore((state) => state.openSearch);
  const openConcierge = useUIStore((state) => state.openConcierge);

  useLockBodyScroll(mobileOpen);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        openSearch();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [openSearch]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 bg-transparent transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          scrolled ? 'py-4 backdrop-blur-md' : 'py-6'
        } ${
          hidden && !mobileOpen
            ? '-translate-y-full opacity-0 pointer-events-none'
            : 'translate-y-0 opacity-100'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 flex items-center justify-between">
          {/* Izquierda: Monograma y Marca */}
          <Link
            to="/"
            className="group flex items-center gap-3.5 focus:outline-none"
            aria-label="Inicio de Auregan Genève"
          >
            <span className="relative flex h-9 w-9 items-center justify-center rounded-full border border-[#C8CDD6]/40 bg-[#15171B]/60 transition-colors duration-500 group-hover:border-[#C8CDD6]">
              <svg
                viewBox="0 0 32 32"
                className="h-4 w-4 text-[#C8CDD6]"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M7 24L16 7L25 24"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M11 19H21"
                  stroke="currentColor"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                />
                <circle cx="16" cy="14" r="1.2" fill="currentColor" />
              </svg>
            </span>
            <div className="flex flex-col">
              <span className="font-display text-lg sm:text-xl tracking-[0.28em] text-[#F5F3EF] leading-none">
                AUREGAN
              </span>
              <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.34em] text-[#C8CDD6]/85 leading-none">
                GENÈVE · 1894
              </span>
            </div>
          </Link>

          {/* Centro: Navegación Minimalista con Text Roll */}
          <nav
            aria-label="Navegación Principal"
            className="hidden md:flex items-center gap-10 lg:gap-14"
          >
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className="group relative py-1 text-xs uppercase tracking-[0.24em] text-[#C8CDD6]/80 hover:text-[#FFFFFF] transition-colors duration-300"
              >
                <TextRoll text={item.label} />
              </NavLink>
            ))}
          </nav>

          {/* Derecha: Iconos de Utilidad */}
          <div className="flex items-center gap-2 sm:gap-4">
            <button
              type="button"
              onClick={openSearch}
              aria-label="Buscar relojes"
              className="p-2.5 text-[#F5F3EF]/80 hover:text-[#C8CDD6] transition-colors duration-300 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C8CDD6] rounded-full"
            >
              <Search className="h-[18px] w-[18px]" strokeWidth={1.5} />
            </button>

            <button
              type="button"
              onClick={openConcierge}
              aria-label="Salón privado de coleccionistas"
              className="hidden sm:inline-flex p-2.5 text-[#F5F3EF]/80 hover:text-[#C8CDD6] transition-colors duration-300 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C8CDD6] rounded-full"
            >
              <User className="h-[18px] w-[18px]" strokeWidth={1.5} />
            </button>

            <button
              type="button"
              onClick={openCart}
              aria-label={`Bolsa de compra con ${totalItems} artículos`}
              className="relative p-2.5 text-[#F5F3EF]/85 hover:text-[#C8CDD6] transition-colors duration-300 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C8CDD6] rounded-full"
            >
              <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.5} />
              <AnimatePresence>
                {totalItems > 0 && (
                  <motion.span
                    key={totalItems}
                    initial={{ scale: 0.4, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.4, opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 450, damping: 24 }}
                    className="absolute top-1 right-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#C8CDD6] px-1 font-mono text-[10px] font-medium text-[#08090B]"
                  >
                    {totalItems}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            {/* Botón Menú Móvil */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={mobileOpen}
              className="md:hidden p-2.5 text-[#F5F3EF] hover:text-[#C8CDD6] transition-colors"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" strokeWidth={1.5} />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={1.5} />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Menú Editorial Móvil */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-30 bg-[#08090B]/98 backdrop-blur-2xl pt-28 pb-10 px-6 flex flex-col justify-between overflow-y-auto md:hidden"
          >
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#C8CDD6] mb-6">
                Navegación
              </p>
              <nav className="flex flex-col gap-5">
                {NAV_LINKS.map((link, idx) => (
                  <motion.div
                    key={link.to}
                    initial={{ opacity: 0, x: -18 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.06 * idx, duration: 0.45 }}
                  >
                    <Link
                      to={link.to}
                      className="flex items-center justify-between font-display text-4xl font-light text-[#F5F3EF] hover:text-[#C8CDD6] transition-colors"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="h-5 w-5 text-[#C8CDD6]/60" strokeWidth={1.3} />
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <div className="mt-10 pt-8 border-t border-[#F5F3EF]/10">
                <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#92949A] mb-4">
                  Categorías Curadas
                </p>
                <div className="grid grid-cols-1 gap-3">
                  {COLLECTIONS.map((col) => (
                    <Link
                      key={col.slug}
                      to={`/watches/categoria/${col.slug}`}
                      className="text-sm text-[#92949A] hover:text-[#F5F3EF] transition-colors flex items-center justify-between py-1"
                    >
                      <span>{col.name}</span>
                      <span className="font-mono text-[10px] text-[#C8CDD6]/70">
                        {col.eyebrow}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-8 border-t border-[#F5F3EF]/10 flex items-center justify-between">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  openConcierge();
                }}
                className="text-xs uppercase tracking-[0.2em] text-[#C8CDD6]"
              >
                Salón Privado
              </button>
              <Link
                to="/cart"
                className="text-xs uppercase tracking-[0.2em] text-[#F5F3EF]"
              >
                Bolsa ({totalItems})
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
