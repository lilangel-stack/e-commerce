import { useRef, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Instagram } from 'lucide-react';
import { HERO_MEDIA } from '../../data/collections';
import { MagneticWrapper } from '../../components/ui/MagneticWrapper';
import {
  getCachedVideoBlobUrlSync,
  loadCachedVideoBlobUrl,
} from '../../utils/videoPreloadCache';

gsap.registerPlugin(ScrollTrigger);

const HERO_MAX_SECONDS = 6;

export function HeroSection() {
  const trackRef = useRef(null);
  const videoRef = useRef(null);
  const contentRef = useRef(null);
  const exitVeilRef = useRef(null);
  const targetTimeRef = useRef(0.01);
  const currentTimeRef = useRef(0.01);
  const maxDurationRef = useRef(HERO_MAX_SECONDS);
  const rafRef = useRef(null);

  const getPreferredHeroUrl = () =>
    typeof window !== 'undefined' && window.innerWidth < 768
      ? HERO_MEDIA.heroMobileVideoUrl
      : HERO_MEDIA.heroVideoUrl;

  const [videoSrc, setVideoSrc] = useState(() => {
    const preferred = getPreferredHeroUrl();
    return getCachedVideoBlobUrlSync(preferred) || preferred;
  });
  const [hasScrolled, setHasScrolled] = useState(false);

  // Carga en RAM del video liviano adaptado a móvil/escritorio
  useEffect(() => {
    let active = true;
    if (!videoSrc.startsWith('blob:')) {
      const preferredUrl = getPreferredHeroUrl();
      loadCachedVideoBlobUrl(preferredUrl).then((resolvedSrc) => {
        if (active && resolvedSrc.startsWith('blob:')) {
          setVideoSrc(resolvedSrc);
        }
      });
    }

    return () => {
      active = false;
    };
  }, [videoSrc]);

  // Vincular GSAP ScrollTrigger una sola vez sin recrearlo cuando el Blob termine de cargar
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: track,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
        onUpdate: (self) => {
          const p = self.progress;
          setHasScrolled(p > 0.03);

          // Mapeo del video de 0s a 6s a lo largo del 0% -> 88% del recorrido
          const videoProgress = Math.min(1, p / 0.88);
          targetTimeRef.current =
            0.01 + videoProgress * (maxDurationRef.current - 0.04);

          // Fundido suave hacia la siguiente sección en el tramo final (86% -> 100%)
          const exitProgress = Math.max(0, Math.min(1, (p - 0.86) / 0.14));
          if (exitVeilRef.current) {
            gsap.set(exitVeilRef.current, { opacity: exitProgress });
          }
          if (contentRef.current) {
            gsap.set(contentRef.current, {
              y: -exitProgress * 28,
              opacity: 1 - exitProgress,
            });
          }
        },
      });
    }, track);

    const refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 160);

    return () => {
      clearTimeout(refreshTimer);
      ctx.revert();
    };
  }, []);

  // Sincronización del elemento <video> y bucle rAF en cuanto el Blob en RAM está listo
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !videoSrc) return undefined;

    video.muted = true;
    video.pause();

    const syncDuration = () => {
      if (video.duration && !Number.isNaN(video.duration)) {
        maxDurationRef.current = Math.min(HERO_MAX_SECONDS, video.duration);
        const desired = Math.max(
          0.01,
          Math.min(maxDurationRef.current - 0.03, targetTimeRef.current)
        );
        currentTimeRef.current = desired;
        try {
          video.currentTime = desired;
        } catch {
          // Ignorar seek inicial antes de buffer listo
        }
      }
    };

    const handleFrameReady = () => {
      syncDuration();
    };

    if (video.readyState >= 1) {
      syncDuration();
    } else {
      video.load();
    }

    video.addEventListener('loadedmetadata', syncDuration);
    video.addEventListener('loadeddata', handleFrameReady);
    video.addEventListener('canplay', handleFrameReady);
    video.addEventListener('durationchange', syncDuration);

    const renderLoop = () => {
      const limit = maxDurationRef.current;
      if (limit > 0 && video.readyState >= 1) {
        const diff = targetTimeRef.current - currentTimeRef.current;
        if (Math.abs(diff) > 0.006) {
          currentTimeRef.current += diff * 0.22;
          const clamped = Math.max(0.01, Math.min(limit - 0.03, currentTimeRef.current));
          if (!video.seeking) {
            try {
              video.currentTime = clamped;
            } catch {
              // Ignorar seek transitorio durante decodificación
            }
          }
        }
      }
      rafRef.current = window.requestAnimationFrame(renderLoop);
    };
    rafRef.current = window.requestAnimationFrame(renderLoop);

    return () => {
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
      video.removeEventListener('loadedmetadata', syncDuration);
      video.removeEventListener('loadeddata', handleFrameReady);
      video.removeEventListener('canplay', handleFrameReady);
      video.removeEventListener('durationchange', syncDuration);
    };
  }, [videoSrc]);

  return (
    <section
      ref={trackRef}
      aria-label="Portada Principal Maison Auregan"
      className="relative h-[280dvh] w-full bg-[#08090B]"
    >
      {/* Escenario sticky a pantalla completa (0% -> 6s del video por scroll) */}
      <div className="sticky top-0 h-[100dvh] w-full overflow-hidden bg-[#08090B]">
        {/* Frame 0 instantáneo (37 KB precargado) para 0ms de pantalla negra al abrir la web */}
        <img
          src={HERO_MEDIA.heroPosterUrl}
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          decoding="sync"
          className="absolute inset-0 h-full w-full object-cover object-left md:object-center select-none pointer-events-none"
        />

        {/* Video de ensamblaje optimizado, siempre visible desde el primer render */}
        <video
          ref={videoRef}
          src={videoSrc}
          poster={HERO_MEDIA.heroPosterUrl}
          muted
          playsInline
          preload="auto"
          className="absolute inset-0 h-full w-full object-cover object-left md:object-center will-change-transform"
        />

        {/* Sombreado editorial sutil hacia la derecha */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#08090B]/15 via-[#08090B]/45 to-[#08090B]/92"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08090B]/85 via-transparent to-[#08090B]/45"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 film-grain opacity-40"
        />

        {/* Velo obsidiana para transición limpia hacia la siguiente sección */}
        <div
          ref={exitVeilRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[#08090B] opacity-0 will-change-opacity z-20"
        />

        {/* Contenido principal */}
        <div
          ref={contentRef}
          className="relative z-10 h-full w-full px-6 sm:px-10 lg:px-12 xl:px-16 flex flex-col justify-between pt-28 sm:pt-32 pb-8 sm:pb-10 will-change-transform"
        >
          <div />

          {/* En móvil alineado a la izquierda; en escritorio justificado a la derecha */}
          <div className="flex w-full justify-start lg:justify-end items-center">
            <div className="w-full lg:ml-auto lg:w-[42%] xl:w-[36%] max-w-[500px] flex flex-col items-start lg:items-end text-left lg:text-right">
              <motion.h1
                initial={{ opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
                className="font-hero text-5xl sm:text-6xl xl:text-[72px] font-light leading-[1.04] tracking-[-0.03em] text-[#F5F3EF] text-left lg:text-right"
              >
                Elegancia atemporal
                <span className="block">y precisión</span>
                <span className="block text-[#D8DDE6]">suiza</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
                className="mt-6 max-w-md lg:ml-auto font-hero text-xs sm:text-sm font-light text-[#B5B9C2] leading-[1.75] text-left lg:text-right"
              >
                En Maison Auregan no somos solo una tienda: somos el espacio donde el tiempo toma forma de elegancia y cada reloj marca el inicio de una nueva historia. Creamos piezas que no solo miden el tiempo, sino que representan estilo, carácter y excelencia.
              </motion.p>

              {/* Botón píldora blanco: izquierda en móvil, derecha en escritorio */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="mt-9 flex flex-wrap items-center justify-start lg:justify-end gap-5"
              >
                <MagneticWrapper strength={0.16} className="order-1 lg:order-2">
                  <Link
                    to="/watches"
                    className="group inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#F5F3EF] hover:bg-[#FFFFFF] text-[#08090B] font-hero text-xs sm:text-sm font-medium tracking-[0.02em] shadow-[0_14px_40px_-10px_rgba(245,243,239,0.35)] transition-all duration-300"
                  >
                    <span>Explorar Relojes</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                      strokeWidth={1.8}
                    />
                  </Link>
                </MagneticWrapper>

                <Link
                  to="/our-story"
                  className="order-2 lg:order-1 font-hero text-xs sm:text-sm font-light text-[#C8CDD6] hover:text-[#FFFFFF] transition-colors px-2 py-2"
                >
                  Nuestra Historia
                </Link>
              </motion.div>
            </div>
          </div>

          {/* Franja inferior minimalista */}
          <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] items-center gap-4 font-hero text-[11px] font-light text-[#92949A]">
            <div className="flex items-center justify-center sm:justify-start gap-6 sm:gap-8 order-2 sm:order-1">
              <a
                href="#featured-collection"
                className="inline-flex items-center gap-2 text-xs text-[#C8CDD6] hover:text-[#F5F3EF] transition-colors"
              >
                <Instagram className="h-4 w-4" strokeWidth={1.6} />
                <span>Instagram</span>
              </a>
            </div>

            <motion.div
              animate={
                hasScrolled
                  ? { y: 0, opacity: 0.3 }
                  : { y: [10, -10, 10], opacity: 0.95 }
              }
              transition={
                hasScrolled
                  ? { duration: 0.4, ease: 'easeOut' }
                  : { duration: 2.2, repeat: Infinity, ease: 'easeInOut' }
              }
              className="order-1 sm:order-2 justify-self-center text-center text-sm sm:text-base md:text-lg font-light tracking-[0.16em] uppercase text-[#E5E9F0] select-none"
            >
              <span>Desliza para ensamblar</span>
            </motion.div>

            <div className="hidden sm:block sm:order-3" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}
