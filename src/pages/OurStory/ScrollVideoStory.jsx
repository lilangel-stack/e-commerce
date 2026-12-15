import { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HERO_MEDIA } from '../../data/collections';
import {
  getCachedVideoBlobUrlSync,
  loadCachedVideoBlobUrl,
} from '../../utils/videoPreloadCache';

gsap.registerPlugin(ScrollTrigger);

const STORY_BEATS = [
  {
    eyebrow: 'MAISON AUREGAN · GINEBRA 1894',
    title: 'Nuestra Historia',
    subtitle: 'Desliza suavemente para recorrer más de un siglo de permanencia mecánica suiza.',
    range: [0, 0.32],
  },
  {
    eyebrow: 'PRECISIÓN EN SILENCIO',
    title: 'Cada Segundo Cuenta una Historia',
    subtitle:
      'Acero 904L cepillado, esfera radial rayos de sol y cronometría regulada a mano.',
    range: [0.32, 0.64],
  },
  {
    eyebrow: 'ATELIER GINEBRA',
    title: 'Diseñado para Generaciones',
    subtitle: 'Descubre la precisión mecánica sin concesiones en cada detalle.',
    range: [0.64, 0.88],
  },
];

export function ScrollVideoStory() {
  const trackRef = useRef(null);
  const videoRef = useRef(null);
  const stageContentRef = useRef(null);
  const exitVeilRef = useRef(null);
  const targetTimeRef = useRef(0.01);
  const currentTimeRef = useRef(0.01);
  const durationRef = useRef(0);
  const rafRef = useRef(null);

  // Inicia siempre con el Blob en caché si existe o directamente con la URL MP4 (nunca undefined)
  const [videoSrc, setVideoSrc] = useState(
    () => getCachedVideoBlobUrlSync(HERO_MEDIA.filmVideoUrl) || HERO_MEDIA.filmVideoUrl
  );
  const [activeBeat, setActiveBeat] = useState(0);
  const [hasScrolled, setHasScrolled] = useState(false);

  // Precarga en RAM para scrubbing ultra fluido en memoria
  useEffect(() => {
    let active = true;
    if (!videoSrc.startsWith('blob:')) {
      loadCachedVideoBlobUrl(HERO_MEDIA.filmVideoUrl).then((resolvedSrc) => {
        if (active && resolvedSrc.startsWith('blob:')) {
          setVideoSrc(resolvedSrc);
        }
      });
    }
    return () => {
      active = false;
    };
  }, [videoSrc]);

  // GSAP ScrollTrigger independiente del estado del video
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
          setHasScrolled(p > 0.02);

          const videoProgress = Math.min(1, p / 0.88);
          if (durationRef.current > 0) {
            targetTimeRef.current = 0.01 + videoProgress * (durationRef.current - 0.05);
          }

          if (p < STORY_BEATS[0].range[1]) setActiveBeat(0);
          else if (p < STORY_BEATS[1].range[1]) setActiveBeat(1);
          else if (p < STORY_BEATS[2].range[1]) setActiveBeat(2);
          else setActiveBeat(-1);

          const exitProgress = Math.max(0, Math.min(1, (p - 0.78) / 0.22));
          if (videoRef.current) {
            gsap.set(videoRef.current, {
              scale: 1 + exitProgress * 0.08,
            });
          }
          if (stageContentRef.current) {
            gsap.set(stageContentRef.current, {
              y: -exitProgress * 36,
              opacity: 1 - exitProgress * 1.15,
            });
          }
          if (exitVeilRef.current) {
            gsap.set(exitVeilRef.current, {
              opacity: exitProgress,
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

  // Sincronización y seek fluido del <video>
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;

    video.muted = true;
    video.pause();

    const syncDuration = () => {
      if (video.duration && !Number.isNaN(video.duration)) {
        durationRef.current = video.duration;
        const desired = Math.max(
          0.01,
          Math.min(durationRef.current - 0.04, targetTimeRef.current)
        );
        currentTimeRef.current = desired;
        try {
          video.currentTime = desired;
        } catch {
          // Ignorar seek inicial antes de buffer listo
        }
      }
    };

    if (video.readyState >= 1) {
      syncDuration();
    } else {
      video.load();
    }

    video.addEventListener('loadedmetadata', syncDuration);
    video.addEventListener('loadeddata', syncDuration);
    video.addEventListener('durationchange', syncDuration);

    const renderLoop = () => {
      const duration = durationRef.current;
      if (duration > 0 && video.readyState >= 1) {
        const diff = targetTimeRef.current - currentTimeRef.current;
        if (Math.abs(diff) > 0.006) {
          currentTimeRef.current += diff * 0.2;
          const clamped = Math.max(0.01, Math.min(duration - 0.04, currentTimeRef.current));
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
      video.removeEventListener('loadeddata', syncDuration);
      video.removeEventListener('durationchange', syncDuration);
    };
  }, [videoSrc]);

  return (
    <section
      ref={trackRef}
      aria-label="Película por scroll de Nuestra Historia"
      className="relative h-[320dvh] w-full bg-[#08090B]"
    >
      <div className="sticky top-0 h-[100dvh] w-full overflow-hidden bg-[#08090B]">
        {/* Póster inmediato mientras decodifica el primer frame */}
        <img
          src={HERO_MEDIA.filmPosterUrl}
          alt=""
          aria-hidden="true"
          decoding="sync"
          className="absolute inset-0 h-full w-full object-cover object-center select-none pointer-events-none"
        />

        {/* Video siempre visible y listo para scrubbing desde el primer render */}
        <video
          ref={videoRef}
          src={videoSrc}
          poster={HERO_MEDIA.filmPosterUrl}
          muted
          playsInline
          preload="auto"
          className="absolute inset-0 h-full w-full object-cover object-center will-change-transform"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#08090B]/65 via-[#08090B]/15 to-[#08090B]"
        />

        <div
          ref={exitVeilRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[#08090B] opacity-0 will-change-opacity"
        />

        <div
          ref={stageContentRef}
          className="relative z-10 h-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 flex flex-col justify-between pt-32 sm:pt-36 pb-10 sm:pb-12 will-change-transform"
        >
          <div />

          <div className="relative min-h-[220px] flex items-center justify-center text-center">
            {STORY_BEATS.map((beat, idx) => {
              const isActive = idx === activeBeat;
              return (
                <div
                  key={beat.eyebrow}
                  className={`absolute inset-x-0 mx-auto max-w-3xl transition-all duration-700 ease-out ${
                    isActive
                      ? 'opacity-100 translate-y-0 pointer-events-auto'
                      : 'opacity-0 translate-y-6 pointer-events-none'
                  }`}
                >
                  <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.34em] text-[#C8CDD6] mb-4">
                    {beat.eyebrow}
                  </p>
                  <h1 className="font-display text-5xl sm:text-6xl md:text-7xl xl:text-[84px] font-light leading-[0.98] text-[#F5F3EF] drop-shadow-[0_12px_40px_rgba(0,0,0,0.9)]">
                    {idx === 0 ? (
                      <>
                        Nuestra <span className="italic text-metallic-gradient">Historia</span>
                      </>
                    ) : (
                      beat.title
                    )}
                  </h1>
                  <p className="mt-5 max-w-xl mx-auto text-sm sm:text-base md:text-lg font-light text-[#E5E9F0]/80 leading-relaxed drop-shadow-[0_4px_20px_rgba(0,0,0,0.85)]">
                    {beat.subtitle}
                  </p>
                </div>
              );
            })}
          </div>

          <div
            className={`flex flex-col items-center gap-3 transition-opacity duration-500 ${
              hasScrolled ? 'opacity-20' : 'opacity-90'
            }`}
          >
            <span className="font-mono text-[9px] uppercase tracking-[0.34em] text-[#C8CDD6]">
              Desliza para Reproducir
            </span>
            <span className="h-9 w-[1px] bg-gradient-to-b from-[#C8CDD6] to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}
