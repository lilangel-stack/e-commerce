import { useState, useMemo, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { SlidersHorizontal, RotateCcw } from 'lucide-react';
import {
  getAllCollections,
  getCollectionBySlug,
  getMaterialOptions,
  filterAndSortWatches,
} from '../../services/watchService';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { PageTransition } from '../../components/animations/PageTransition';
import { WatchCard } from '../../components/products/WatchCard';
import { LuxuryButton } from '../../components/ui/LuxuryButton';
import { PromoCarousel } from './PromoCarousel';

const SORT_OPTIONS = [
  { value: 'featured', label: 'Curado por el Atelier' },
  { value: 'price-desc', label: 'Precio: Mayor a Menor' },
  { value: 'price-asc', label: 'Precio: Menor a Mayor' },
  { value: 'name-asc', label: 'Modelo: A – Z' },
];

export function WatchesPage() {
  const { category } = useParams();
  const navigate = useNavigate();

  const activeCategory = category || 'all';
  const [selectedMaterial, setSelectedMaterial] = useState('Todos los Materiales');
  const [sortBy, setSortBy] = useState('featured');

  const collections = useMemo(() => getAllCollections(), []);
  const materials = useMemo(() => getMaterialOptions(), []);
  const activeCollectionMeta = useMemo(
    () => (activeCategory !== 'all' ? getCollectionBySlug(activeCategory) : null),
    [activeCategory]
  );

  useEffect(() => {
    setSelectedMaterial('Todos los Materiales');
  }, [activeCategory]);

  useDocumentTitle(
    activeCollectionMeta ? activeCollectionMeta.name : 'Relojes',
    activeCollectionMeta
      ? activeCollectionMeta.description
      : 'Explora los relojes de lujo Maison Valencourt en las disciplinas Automáticos, Esqueleto, Tourbillon, Cronógrafo y Ediciones Limitadas.'
  );

  const watches = useMemo(
    () =>
      filterAndSortWatches({
        collection: activeCategory,
        material: selectedMaterial,
        sortBy,
      }),
    [activeCategory, selectedMaterial, sortBy]
  );

  const handleSelectCategory = (slug) => {
    if (slug === 'all') {
      navigate('/watches');
    } else {
      navigate(`/watches/categoria/${slug}`);
    }
  };

  return (
    <PageTransition>
      {/* Carrusel principal a pantalla completa inspirado en Chronoswiss */}
      <PromoCarousel />

      {/* Encabezado de Relojes + categorías debajo del carrusel */}
      <section className="relative pt-16 sm:pt-20 pb-12 bg-[#08090B]">
        <div className="max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <div className="flex items-center gap-3 mb-3.5">
                <span className="h-[1px] w-7 bg-[#C8CDD6]" />
                <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-[#C8CDD6]">
                  {activeCollectionMeta
                    ? `${activeCollectionMeta.eyebrow} · ${activeCollectionMeta.caliberHighlight}`
                    : 'Catálogo de Alta Relojería de Ginebra'}
                </span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-light text-[#F5F3EF] leading-[1.04]">
                {activeCollectionMeta ? activeCollectionMeta.name : 'Relojes'}
              </h1>

              <p className="mt-4 max-w-2xl text-sm sm:text-base font-light text-[#92949A] leading-relaxed">
                {activeCollectionMeta
                  ? activeCollectionMeta.description
                  : 'Cada reloj de Maison Valencourt se esculpe en pequeñas series anuales, se regula en cinco posiciones y se entrega con su certificado cronométrico de Ginebra.'}
              </p>
            </div>

            {activeCollectionMeta && (
              <div className="lg:col-span-4 flex lg:justify-end">
                <div className="inline-flex items-center gap-4 p-4 rounded-2xl bg-[#111317]/80 backdrop-blur-md">
                  <img
                    src={activeCollectionMeta.heroImage}
                    alt={activeCollectionMeta.name}
                    className="h-14 w-14 rounded-xl object-cover"
                  />
                  <div>
                    <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-[#C8CDD6]">
                      Firma de Disciplina
                    </p>
                    <p className="font-display text-lg text-[#F5F3EF]">
                      {activeCollectionMeta.tagline}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Selector de categorías */}
          <div className="mt-10 flex items-center gap-2.5 overflow-x-auto pb-2 no-scrollbar">
            {[
              { slug: 'all', name: 'Todas las Piezas' },
              ...collections.map((c) => ({ slug: c.slug, name: c.name })),
            ].map((tab) => {
              const isSelected = activeCategory === tab.slug;
              return (
                <button
                  key={tab.slug}
                  type="button"
                  onClick={() => handleSelectCategory(tab.slug)}
                  className={`relative shrink-0 px-5 py-2.5 rounded-full text-xs uppercase tracking-[0.2em] transition-colors duration-300 border ${
                    isSelected
                      ? 'text-[#08090B] border-[#C8CDD6]'
                      : 'text-[#92949A] border-[#F5F3EF]/10 hover:text-[#F5F3EF] hover:border-[#F5F3EF]/30 bg-[#111317]/60'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="activeWatchCategoryPill"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#C8CDD6]"
                    />
                  )}
                  <span className="relative z-10">{tab.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Barra de filtros y grilla del catálogo */}
      <section className="pb-20 bg-[#08090B]">
        <div className="max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 pb-8 mb-8">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.24em] text-[#92949A] mr-2">
                <SlidersHorizontal className="h-3.5 w-3.5 text-[#C8CDD6]" />
                Material de Caja
              </span>
              <select
                aria-label="Filtrar por material de caja"
                value={selectedMaterial}
                onChange={(e) => setSelectedMaterial(e.target.value)}
                className="rounded-xl bg-[#15171B] border border-[#F5F3EF]/12 px-4 py-2 text-xs text-[#F5F3EF] focus:border-[#C8CDD6] focus:outline-none"
              >
                {materials.map((mat) => (
                  <option key={mat} value={mat} className="bg-[#15171B]">
                    {mat}
                  </option>
                ))}
              </select>

              {(selectedMaterial !== 'Todos los Materiales' || activeCategory !== 'all') && (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedMaterial('Todos los Materiales');
                    if (activeCategory !== 'all') handleSelectCategory('all');
                  }}
                  className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.18em] text-[#C8CDD6] hover:text-[#E5E9F0] px-2 py-1"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>Restablecer</span>
                </button>
              )}
            </div>

            <div className="flex items-center justify-between md:justify-end gap-5">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#92949A]">
                {watches.length} {watches.length === 1 ? 'Pieza' : 'Piezas'}
              </span>
              <select
                aria-label="Ordenar relojes"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="rounded-xl bg-[#15171B] border border-[#F5F3EF]/12 px-4 py-2 text-xs text-[#F5F3EF] focus:border-[#C8CDD6] focus:outline-none"
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value} className="bg-[#15171B]">
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {watches.length === 0 ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="py-24 rounded-2xl text-center bg-[#0D0F13]"
              >
                <h2 className="font-display text-3xl text-[#F5F3EF] font-light">
                  No Hay Piezas que Coincidan con tu Selección
                </h2>
                <p className="mt-3 text-sm text-[#92949A]">
                  Ajusta el filtro de material o explora las cinco disciplinas de Ginebra.
                </p>
                <div className="mt-7">
                  <LuxuryButton
                    variant="outline"
                    size="sm"
                    className="rounded-full"
                    onClick={() => {
                      setSelectedMaterial('Todos los Materiales');
                      handleSelectCategory('all');
                    }}
                  >
                    Ver Todos los Relojes
                  </LuxuryButton>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key={`${activeCategory}-${selectedMaterial}-${sortBy}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {watches.map((watch, index) => (
                  <WatchCard key={watch.id} watch={watch} index={index} />
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Banner inferior de encargos a medida */}
          <div className="mt-24 p-8 sm:p-12 rounded-2xl bg-gradient-to-r from-[#12141A] via-[#0E1014] to-[#14161B] flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#C8CDD6]">
                Encargos a Medida
              </p>
              <h3 className="mt-2 font-display text-3xl sm:text-4xl font-light text-[#F5F3EF]">
                ¿Buscas una Asignación o Grabado Personalizado?
              </h3>
              <p className="mt-2 text-sm font-light text-[#92949A] max-w-xl">
                Nuestros asesores horológicos en Ginebra asisten a coleccionistas privados con ediciones raras, personalización de correas y entrega internacional asegurada.
              </p>
            </div>
            <Link to="/our-story" className="shrink-0">
              <LuxuryButton variant="outline" className="rounded-full">
                Explorar el Atelier
              </LuxuryButton>
            </Link>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
