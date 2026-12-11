import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, RotateCw } from 'lucide-react';
import { getWatchBySlug, formatPrice } from '../../services/watchService';
import { ATELIER_MEDIA } from '../../data/watches';
import { navigateWithWatchTransition } from '../../utils/viewTransitionNavigate';

import cutoutAetheris from '../../assets/images/cutouts/promo-aetheris-chrono.png';
import cutoutSolaris from '../../assets/images/cutouts/promo-solaris-integrated.png';
import cutoutCalibre from '../../assets/images/cutouts/promo-calibre-skeleton.png';
import cutoutValkyrie from '../../assets/images/cutouts/promo-valkyrie-chrono.png';

const PROMO_SLIDES = [
  {
    id: 'promo-emerald',
    watchSlug: 'aetheris-chrono-verde',
    cutoutImage: cutoutAetheris,
    badge: 'NUEVO LANZAMIENTO · -14%',
    titleLines: ['AETHERIS', 'CHRONO', 'VERDE'],
    availability: 'DISPONIBLE',
    originalPrice: 52000,
    promoPrice: 44900,
    accent: '#27B887',
    accentText: '#041A13',
    restAngle: { rotateZ: 24, rotateY: -18, rotateX: 8 },
    ambientGradient:
      'radial-gradient(ellipse 75% 80% at 32% 24%, rgba(16, 138, 102, 0.48) 0%, rgba(10, 62, 52, 0.26) 44%, rgba(8, 9, 11, 0) 78%)',
    watchHalo:
      'radial-gradient(circle at 50% 50%, rgba(39, 184, 135, 0.28) 0%, rgba(8, 9, 11, 0) 68%)',
  },
  {
    id: 'promo-solaris',
    watchSlug: 'solaris-integrated-40',
    cutoutImage: cutoutSolaris,
    badge: 'PROMOCIÓN ATELIER · -12%',
    titleLines: ['SOLARIS', 'INTEGRATED', 'GOLD 40'],
    availability: 'DISPONIBLE',
    originalPrice: 53200,
    promoPrice: 46800,
    accent: '#D4AF6A',
    accentText: '#08090B',
    restAngle: { rotateZ: 22, rotateY: -16, rotateX: 9 },
    ambientGradient:
      'radial-gradient(ellipse 75% 80% at 32% 24%, rgba(196, 148, 72, 0.44) 0%, rgba(96, 68, 28, 0.24) 44%, rgba(8, 9, 11, 0) 78%)',
    watchHalo:
      'radial-gradient(circle at 50% 50%, rgba(212, 175, 106, 0.28) 0%, rgba(8, 9, 11, 0) 68%)',
  },
  {
    id: 'promo-skeleton',
    watchSlug: 'calibre-x09-openworked',
    cutoutImage: cutoutCalibre,
    badge: 'ALTA RELOJERÍA · -10%',
    titleLines: ['CALIBRE X‑09', 'OPENWORKED', 'TITANIUM'],
    availability: 'LOTE LIMITADO',
    originalPrice: 76500,
    promoPrice: 68900,
    accent: '#5CA0F2',
    accentText: '#061224',
    restAngle: { rotateZ: 25, rotateY: -19, rotateX: 7 },
    ambientGradient:
      'radial-gradient(ellipse 75% 80% at 32% 24%, rgba(38, 98, 198, 0.46) 0%, rgba(18, 42, 92, 0.26) 44%, rgba(8, 9, 11, 0) 78%)',
    watchHalo:
      'radial-gradient(circle at 50% 50%, rgba(92, 160, 242, 0.26) 0%, rgba(8, 9, 11, 0) 68%)',
  },
  {
    id: 'promo-valkyrie',
    watchSlug: 'valkyrie-rattrapante',
    cutoutImage: cutoutValkyrie,
    badge: 'CRONÓMETRO 5 HZ · ENVÍO 24H',
    titleLines: ['VALKYRIE', 'RATTRAPANTE', 'CERAMIC'],
    availability: 'DISPONIBLE',
    originalPrice: 61500,
    promoPrice: 54200,
    accent: '#C8CDD6',
    accentText: '#08090B',
    restAngle: { rotateZ: 23, rotateY: -17, rotateX: 8 },
    ambientGradient:
      'radial-gradient(ellipse 75% 80% at 32% 24%, rgba(132, 144, 168, 0.36) 0%, rgba(46, 54, 70, 0.22) 44%, rgba(8, 9, 11, 0) 78%)',
    watchHalo:
      'radial-gradient(circle at 50% 50%, rgba(200, 205, 214, 0.24) 0%, rgba(8, 9, 11, 0) 68%)',
  },
];

const AUTOPLAY_MS = 5600;

export function PromoCarousel() {
  const navigate = useNavigate();
  const watchImgRef = useRef(null);
  const [[currentIndex, direction], setPage] = useState([0, 1]);
  const [showCalibreBack, setShowCalibreBack] = useState(false);
  const [paused, setPaused] = useState(false);
  const [pointerOffset, setPointerOffset] = useState({ rx: 0, ry: 0 });

  const paginate = (newDirection) => {
    setShowCalibreBack(false);
    setPage(([prev]) => [
      (prev + newDirection + PROMO_SLIDES.length) % PROMO_SLIDES.length,
      newDirection,
    ]);
  };

  const goTo = (index) => {
    setShowCalibreBack(false);
    setPage(([prev]) => [index, index >= prev ? 1 : -1]);
  };

  useEffect(() => {
    if (paused) return undefined;
    const timer = setInterval(() => {
      paginate(1);
    }, AUTOPLAY_MS);
    return () => clearInterval(timer);
  }, [paused, currentIndex]);

  const promo = PROMO_SLIDES[currentIndex];
  const prevSlide =
    PROMO_SLIDES[(currentIndex - 1 + PROMO_SLIDES.length) % PROMO_SLIDES.length];
  const nextSlide = PROMO_SLIDES[(currentIndex + 1) % PROMO_SLIDES.length];
  const watch = getWatchBySlug(promo.watchSlug);

  if (!watch) return null;

  const handleInspect = () => {
    navigateWithWatchTransition({
      navigate,
      to: `/watches/${watch.slug}`,
      sourceEl: watchImgRef.current,
    });
  };

  const handleStageMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setPointerOffset({
      rx: -ny * 8,
      ry: nx * 10,
    });
  };

  const resetPointer = () => setPointerOffset({ rx: 0, ry: 0 });

  return (
    <section
      aria-label="Promociones Destacadas de Alta Relojería"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => {
        setPaused(false);
        resetPointer();
      }}
      onMouseMove={handleStageMove}
      className="relative min-h-[92dvh] lg:min-h-[88vh] w-full flex flex-col justify-between overflow-hidden bg-[#08090B] pt-28 sm:pt-32 pb-8"
    >
      {/* Atmósfera cromática envolvente que transiciona según el reloj activo */}
      <AnimatePresence mode="sync">
        <motion.div
          key={`bg-${promo.id}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{ background: promo.ambientGradient }}
        />
      </AnimatePresence>

      {/* Degradado inferior hacia negro obsidiana */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#08090B] via-[#08090B]/70 to-transparent z-10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 film-grain opacity-40"
      />

      {/* Escenario principal en 3 columnas estilo Chronoswiss */}
      <div className="relative z-20 flex-1 w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 flex flex-col justify-center">
        {/* Fila superior: Píldora de promoción + Disponibilidad */}
        <div className="flex items-center justify-between gap-4 mb-6 lg:mb-0">
          <AnimatePresence mode="wait">
            <motion.span
              key={`badge-${promo.id}`}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.35 }}
              className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#08090B]/45 backdrop-blur-md border border-[#F5F3EF]/14 font-mono text-[10px] uppercase tracking-[0.22em] text-[#F5F3EF]"
            >
              {promo.badge}
            </motion.span>
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <motion.div
              key={`avail-${promo.id}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="hidden sm:inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.24em]"
              style={{ color: promo.accent }}
            >
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{
                  backgroundColor: promo.accent,
                  boxShadow: `0 0 10px ${promo.accent}`,
                }}
              />
              <span>{promo.availability}</span>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Grid 3 columnas: Izquierda (Info), Centro (Reloj PNG recortado en ángulo 3D), Derecha (Miniatura Calibre) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-4 items-center my-auto py-4">
          {/* Izquierda */}
          <div className="lg:col-span-4 order-2 lg:order-1">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={`info-${promo.id}`}
                initial={{ opacity: 0, x: direction > 0 ? -28 : 28, filter: 'blur(8px)' }}
                animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, x: direction > 0 ? 22 : -22, filter: 'blur(8px)' }}
                transition={{
                  x: { type: 'spring', stiffness: 240, damping: 18, bounce: 0.38 },
                  opacity: { duration: 0.35 },
                  filter: { duration: 0.35 },
                }}
                className="space-y-4"
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#F5F3EF]/65">
                  {watch.reference}
                </p>

                <h2 className="font-display text-4xl sm:text-5xl xl:text-[54px] font-light uppercase leading-[1.02] tracking-[-0.02em] text-[#F5F3EF]">
                  {promo.titleLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </h2>

                <div className="flex items-baseline gap-3.5 pt-1">
                  <span className="font-display text-2xl sm:text-3xl font-normal text-[#F5F3EF]">
                    {formatPrice(promo.promoPrice)}
                  </span>
                  <span className="font-mono text-xs text-[#F5F3EF]/45 line-through">
                    {formatPrice(promo.originalPrice)}
                  </span>
                </div>

                <div className="pt-3">
                  <motion.button
                    type="button"
                    onClick={handleInspect}
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                    style={{
                      backgroundColor: promo.accent,
                      color: promo.accentText,
                      boxShadow: `0 12px 34px -10px ${promo.accent}`,
                    }}
                    className="inline-flex items-center justify-center px-7 py-3 rounded-full font-mono text-[11px] font-semibold uppercase tracking-[0.2em] transition-all duration-300"
                  >
                    Descubrir Más
                  </motion.button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Centro: Reloj sin fondo flotando en ángulo diagonal 3D estilo Chronoswiss */}
          <div className="lg:col-span-5 order-1 lg:order-2 flex items-center justify-center">
            <div
              className="relative w-full max-w-[460px] sm:max-w-[520px] aspect-square flex items-center justify-center"
              style={{ perspective: 1100 }}
            >
              {/* Halo luminoso puro detrás de la silueta recortada */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-4 rounded-full blur-3xl transition-all duration-700"
                style={{ background: promo.watchHalo }}
              />

              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={`${promo.id}-${showCalibreBack ? 'back' : 'front'}`}
                  custom={direction}
                  initial={{
                    opacity: 0,
                    scale: 0.74,
                    x: direction > 0 ? 75 : -75,
                    rotateZ: showCalibreBack
                      ? 0
                      : promo.restAngle.rotateZ + (direction > 0 ? 18 : -18),
                    rotateY: showCalibreBack ? -25 : promo.restAngle.rotateY - 12,
                    rotateX: showCalibreBack ? 0 : promo.restAngle.rotateX,
                    filter: 'blur(18px)',
                  }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    x: 0,
                    rotateZ: showCalibreBack ? 0 : promo.restAngle.rotateZ,
                    rotateY:
                      (showCalibreBack ? 0 : promo.restAngle.rotateY) + pointerOffset.ry,
                    rotateX:
                      (showCalibreBack ? 0 : promo.restAngle.rotateX) + pointerOffset.rx,
                    filter: 'blur(0px)',
                  }}
                  exit={{
                    opacity: 0,
                    scale: 0.8,
                    x: direction > 0 ? -70 : 70,
                    rotateZ: showCalibreBack
                      ? 0
                      : promo.restAngle.rotateZ + (direction > 0 ? -16 : 16),
                    rotateY: showCalibreBack ? 25 : promo.restAngle.rotateY + 12,
                    filter: 'blur(18px)',
                  }}
                  transition={{
                    scale: { type: 'spring', stiffness: 225, damping: 14, bounce: 0.46 },
                    x: { type: 'spring', stiffness: 225, damping: 16, bounce: 0.42 },
                    rotateZ: { type: 'spring', stiffness: 195, damping: 14 },
                    rotateY: { type: 'spring', stiffness: 140, damping: 18 },
                    rotateX: { type: 'spring', stiffness: 140, damping: 18 },
                    opacity: { duration: 0.3 },
                    filter: { duration: 0.34 },
                  }}
                  onClick={handleInspect}
                  style={{ transformStyle: 'preserve-3d' }}
                  className="relative z-10 h-[340px] sm:h-[430px] lg:h-[480px] w-full flex items-center justify-center cursor-pointer group will-change-transform"
                >
                  <img
                    ref={watchImgRef}
                    data-vt-watch-source
                    src={showCalibreBack ? ATELIER_MEDIA.movementMacro : promo.cutoutImage}
                    alt={
                      showCalibreBack
                        ? `Calibre mecánico de ${watch.name}`
                        : watch.name
                    }
                    className={`h-full w-full transition-transform duration-700 group-hover:scale-[1.04] select-none ${
                      showCalibreBack
                        ? 'object-cover rounded-full max-h-[340px] max-w-[340px] sm:max-h-[380px] sm:max-w-[380px] ring-1 ring-[#F5F3EF]/20 shadow-[0_36px_80px_rgba(0,0,0,0.92)]'
                        : 'object-contain drop-shadow-[0_42px_68px_rgba(0,0,0,0.88)]'
                    }`}
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Derecha: Miniatura interactiva para alternar esfera / calibre */}
          <div className="lg:col-span-3 order-3 hidden lg:flex flex-col items-end justify-center">
            <button
              type="button"
              onClick={() => setShowCalibreBack((prev) => !prev)}
              className="group relative w-44 aspect-[16/10] rounded-xl overflow-hidden bg-[#0E1014]/80 backdrop-blur-md shadow-[0_18px_45px_rgba(0,0,0,0.85)] ring-1 ring-[#F5F3EF]/15 hover:ring-[#F5F3EF]/40 transition-all duration-300"
              aria-label={showCalibreBack ? 'Ver esfera frontal' : 'Ver calibre interior'}
            >
              <img
                src={showCalibreBack ? promo.cutoutImage : ATELIER_MEDIA.movementMacro}
                alt={showCalibreBack ? 'Vista frontal' : 'Vista del calibre'}
                className={`h-full w-full opacity-85 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500 ${
                  showCalibreBack ? 'object-contain p-2 rotate-[20deg]' : 'object-cover'
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#08090B]/80 via-[#08090B]/20 to-transparent flex items-center justify-center">
                <span className="h-9 w-9 rounded-full bg-[#08090B]/70 backdrop-blur-md border border-[#F5F3EF]/25 flex items-center justify-center text-[#F5F3EF] group-hover:scale-110 transition-transform">
                  <RotateCw className="h-4 w-4" strokeWidth={1.6} />
                </span>
              </div>
              <span className="absolute bottom-2 inset-x-0 text-center font-mono text-[9px] uppercase tracking-[0.2em] text-[#F5F3EF]/85">
                {showCalibreBack ? 'Ver Esfera' : 'Ver Calibre'}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Barra inferior estilo Chronoswiss */}
      <div className="relative z-20 w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 pt-4">
        <div className="flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => paginate(-1)}
            className="group inline-flex items-center gap-2.5 text-left font-mono text-[10px] uppercase tracking-[0.2em] text-[#F5F3EF]/60 hover:text-[#F5F3EF] transition-colors"
          >
            <span className="h-7 w-7 rounded-full border border-[#F5F3EF]/15 group-hover:border-[#F5F3EF]/50 flex items-center justify-center transition-colors">
              <ChevronLeft className="h-3.5 w-3.5" />
            </span>
            <span className="hidden md:inline truncate max-w-[200px]">
              {prevSlide.titleLines.join(' ')}
            </span>
          </button>

          <div className="flex items-center gap-2">
            {PROMO_SLIDES.map((item, idx) => {
              const active = idx === currentIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => goTo(idx)}
                  aria-label={`Promoción ${idx + 1}: ${item.titleLines.join(' ')}`}
                  className="py-2 px-0.5 focus:outline-none"
                >
                  <span
                    className={`relative block h-[3px] rounded-full overflow-hidden transition-all duration-400 ${
                      active ? 'w-11 bg-[#F5F3EF]/25' : 'w-3 bg-[#F5F3EF]/25 hover:bg-[#F5F3EF]/55'
                    }`}
                  >
                    {active && (
                      <motion.span
                        key={`${currentIndex}-${paused}`}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: paused ? 0.5 : 1 }}
                        transition={{
                          duration: paused ? 0.2 : AUTOPLAY_MS / 1000,
                          ease: 'linear',
                        }}
                        style={{ backgroundColor: promo.accent }}
                        className="absolute inset-0 origin-left"
                      />
                    )}
                  </span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => paginate(1)}
            className="group inline-flex items-center gap-2.5 text-right font-mono text-[10px] uppercase tracking-[0.2em] text-[#F5F3EF]/60 hover:text-[#F5F3EF] transition-colors"
          >
            <span className="hidden md:inline truncate max-w-[200px]">
              {nextSlide.titleLines.join(' ')}
            </span>
            <span className="h-7 w-7 rounded-full border border-[#F5F3EF]/15 group-hover:border-[#F5F3EF]/50 flex items-center justify-center transition-colors">
              <ChevronRight className="h-3.5 w-3.5" />
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
