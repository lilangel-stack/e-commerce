import { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ZoomIn, Maximize2, X } from 'lucide-react';
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll';

export function WatchZoomStage({ gallery, watchName }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isZooming, setIsZooming] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 50, y: 50 });
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const stageRef = useRef(null);

  useLockBodyScroll(lightboxOpen);

  useEffect(() => {
    if (!lightboxOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxOpen]);

  const currentMedia = gallery[activeIdx] || gallery[0];

  const handleMouseMove = (e) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
    setZoomPos({ x, y });
  };

  return (
    <div className="space-y-4">
      {/* Main Interactive Magnifier Stage — refined compact gallery height & rounded frame */}
      <div
        ref={stageRef}
        onMouseEnter={() => setIsZooming(true)}
        onMouseLeave={() => setIsZooming(false)}
        onMouseMove={handleMouseMove}
        onClick={() => setLightboxOpen(true)}
        className="group relative aspect-[4/3.35] sm:aspect-[16/12.8] max-h-[530px] w-full rounded-2xl bg-[#050608] overflow-hidden cursor-zoom-in select-none shadow-[0_28px_80px_-24px_rgba(0,0,0,0.9)]"
      >
        {/* Subtle studio radial pedestal halo */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-85"
          style={{
            background:
              'radial-gradient(circle at 50% 44%, rgba(200,205,214,0.14) 0%, rgba(21,23,27,0.18) 42%, rgba(5,6,8,0) 74%)',
          }}
        />

        <AnimatePresence mode="wait" initial={false}>
          <motion.img
            key={currentMedia.src}
            src={currentMedia.src}
            alt={`${watchName} — ${currentMedia.label}`}
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className={`relative z-10 h-full w-full transition-transform duration-200 ease-out ${
              activeIdx === 0
                ? 'object-contain object-center p-2 sm:p-4'
                : 'object-cover object-center'
            }`}
            style={{
              ...(activeIdx === 0 ? { viewTransitionName: 'watch-hero' } : {}),
              ...(isZooming
                ? {
                    transform: 'scale(2.15)',
                    transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`,
                  }
                : {}),
            }}
          />
        </AnimatePresence>

        {/* Bottom Caption & Zoom Indicator */}
        <div className="pointer-events-none absolute bottom-3.5 left-3.5 right-3.5 z-20 flex items-center justify-between gap-3">
          <div className="px-3.5 py-2 rounded-xl luxury-glass border border-[#F5F3EF]/12 max-w-[74%]">
            <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-[#C8CDD6]">
              {currentMedia.label}
            </p>
            <p className="hidden sm:block text-[11px] font-light text-[#F5F3EF]/75 truncate mt-0.5">
              {currentMedia.caption}
            </p>
          </div>

          <div className="flex items-center gap-2 px-3 py-2 rounded-xl luxury-glass border border-[#F5F3EF]/12 text-[10px] font-mono uppercase tracking-[0.2em] text-[#F5F3EF]/85">
            {isZooming ? (
              <>
                <ZoomIn className="h-3.5 w-3.5 text-[#C8CDD6]" />
                <span className="hidden sm:inline">Lupa 2.1x</span>
              </>
            ) : (
              <>
                <Maximize2 className="h-3.5 w-3.5 text-[#C8CDD6]" />
                <span className="hidden sm:inline">Ampliar</span>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Gallery Thumbnail Strip */}
      <div className="grid grid-cols-3 gap-3.5">
        {gallery.map((media, idx) => {
          const isActive = idx === activeIdx;
          return (
            <button
              key={media.label}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`group relative aspect-[16/10] rounded-xl overflow-hidden bg-[#0A0C0F] transition-all duration-300 text-left ${
                isActive
                  ? 'opacity-100 ring-1 ring-[#C8CDD6]/45'
                  : 'opacity-55 hover:opacity-95'
              }`}
            >
              <img
                src={media.src}
                alt={`${watchName} view ${idx + 1}: ${media.label}`}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#08090B]/92 to-transparent px-2.5 py-2">
                <span className="block font-mono text-[9px] uppercase tracking-[0.18em] text-[#F5F3EF]/90 truncate">
                  0{idx + 1} · {media.label}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Fullscreen Inspection Lightbox mounted at document.body to escape stacking contexts */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {lightboxOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setLightboxOpen(false)}
                className="fixed inset-0 z-[999] bg-[#050608]/96 backdrop-blur-2xl flex items-center justify-center p-4 sm:p-10"
                role="dialog"
                aria-modal="true"
                aria-label={`Inspección en alta resolución de ${watchName}`}
              >
                <button
                  type="button"
                  onClick={() => setLightboxOpen(false)}
                  aria-label="Cerrar vista ampliada"
                  className="fixed top-6 right-6 z-20 p-3 rounded-full border border-[#F5F3EF]/20 bg-[#15171B]/90 text-[#F5F3EF] hover:border-[#C8CDD6] hover:text-[#FFFFFF] transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>

                <motion.div
                  initial={{ scale: 0.94, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.96, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  className="max-w-5xl w-full flex flex-col items-center gap-5"
                >
                  <img
                    src={currentMedia.src}
                    alt={`${watchName} — ${currentMedia.label}`}
                    className="max-h-[80vh] w-auto rounded-2xl object-contain border border-[#F5F3EF]/14 shadow-2xl"
                  />
                  <div className="text-center">
                    <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#C8CDD6]">
                      {currentMedia.label}
                    </p>
                    <p className="mt-1 text-sm font-light text-[#92949A]">
                      {currentMedia.caption}
                    </p>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
}
