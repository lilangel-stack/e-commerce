import { useRef, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HERO_MEDIA } from '../../data/collections';
import { ATELIER_MEDIA } from '../../data/watches';
import { Reveal } from '../../components/animations/Reveal';

gsap.registerPlugin(ScrollTrigger);

const STORY_CHAPTERS = [
  {
    index: '01',
    eyebrow: 'ARQUITECTURA DE CAJA',
    title: 'Fresada en Titanio Aeroespacial Grado 5',
    description:
      'Cada plano octogonal se mecaniza con una tolerancia de cinco micras, luego se cepilla a mano en granos satinados alternos y se remata con biseles pulidos a espejo.',
    metricValue: '41,5 mm',
    metricLabel: 'Diámetro Escultórico',
    secondaryValue: '9,4 mm',
    secondaryLabel: 'Perfil Ultrafino',
  },
  {
    index: '02',
    eyebrow: 'SUSPENSIÓN ÓPTICA',
    title: 'Un Escenario Calado Flotando en la Oscuridad',
    description:
      'El cristal de zafiro abombado con tratamiento antirreflejos desaparece ante la mirada, revelando puentes en rutenio oscuro biselados a mano y una jaula de tourbillon volante.',
    metricValue: '0,29 g',
    metricLabel: 'Jaula de Titanio Ingrávida',
    secondaryValue: '28.800',
    secondaryLabel: 'Alternancias por Hora',
  },
  {
    index: '03',
    eyebrow: 'MACRO CALIBRE VC-01',
    title: '312 Componentes. 180 Horas de Acabado Manual.',
    description:
      'Desde cojinetes de rubí sintético carmesí hasta microtornillos azulados al fuego y decoración Côtes de Genève, cada ángulo oculto lleva la firma de un maestro relojero.',
    metricValue: '33',
    metricLabel: 'Cojinetes de Rubí',
    secondaryValue: '78 Horas',
    secondaryLabel: 'Autonomía Doble Barrilete',
  },
];

export function CalibreStorySection() {
  const containerRef = useRef(null);
  const watchImgRef = useRef(null);
  const macroImgRef = useRef(null);
  const glowRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: '+=2400',
          pin: true,
          scrub: 0.9,
          anticipatePin: 1,
          onUpdate: (self) => {
            const p = self.progress;
            if (p < 0.34) setActiveIndex(0);
            else if (p < 0.68) setActiveIndex(1);
            else setActiveIndex(2);
          },
        },
      });

      tl.fromTo(
        watchImgRef.current,
        { scale: 1, yPercent: 0, opacity: 1 },
        { scale: 1.38, yPercent: -6, duration: 1, ease: 'power1.inOut' },
        0
      )
        .to(
          glowRef.current,
          { scale: 1.35, opacity: 0.95, duration: 1, ease: 'none' },
          0
        )
        .to(
          watchImgRef.current,
          { scale: 1.72, opacity: 0, duration: 0.85, ease: 'power2.inOut' },
          1.05
        )
        .fromTo(
          macroImgRef.current,
          { scale: 1.24, opacity: 0 },
          { scale: 1.03, opacity: 1, duration: 1.05, ease: 'power2.out' },
          1.0
        );
    });

    return () => mm.revert();
  }, []);

  const currentChapter = STORY_CHAPTERS[activeIndex];

  return (
    <section
      aria-label="Historia de Ingeniería"
      className="relative bg-[#08090B]"
    >
      {/* Secuencia fijada con GSAP para escritorio */}
      <div
        ref={containerRef}
        className="hidden lg:flex relative min-h-screen w-full items-center overflow-hidden"
      >
        <div
          ref={glowRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            background:
              'radial-gradient(circle at 64% 50%, rgba(200,205,214,0.18) 0%, rgba(36,68,132,0.12) 38%, rgba(8,9,11,0) 70%)',
          }}
        />

        <div className="relative z-10 max-w-[1440px] mx-auto w-full px-14 grid grid-cols-12 gap-10 items-center">
          {/* Narrativa izquierda + riel de progreso */}
          <div className="col-span-5 flex gap-8 items-start">
            <div className="flex flex-col items-center gap-5 pt-2">
              {STORY_CHAPTERS.map((chap, idx) => (
                <div key={chap.index} className="flex flex-col items-center gap-3">
                  <span
                    className={`font-mono text-[10px] tracking-[0.2em] transition-colors duration-500 ${
                      activeIndex === idx ? 'text-[#C8CDD6]' : 'text-[#92949A]/40'
                    }`}
                  >
                    {chap.index}
                  </span>
                  {idx < STORY_CHAPTERS.length - 1 && (
                    <span
                      className={`w-[1px] h-14 transition-colors duration-500 ${
                        activeIndex > idx ? 'bg-[#C8CDD6]' : 'bg-[#F5F3EF]/12'
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>

            <div className="min-h-[340px] flex flex-col justify-between">
              <div key={currentChapter.index} className="transition-all duration-500">
                <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-[#C8CDD6] mb-4">
                  {currentChapter.index} / {currentChapter.eyebrow}
                </p>
                <h2 className="font-display text-5xl xl:text-[54px] font-light text-[#F5F3EF] leading-[1.05]">
                  {currentChapter.title}
                </h2>
                <p className="mt-6 text-base font-light text-[#92949A] leading-relaxed">
                  {currentChapter.description}
                </p>
              </div>

              <div className="mt-10 pt-7 border-t border-[#F5F3EF]/10 grid grid-cols-2 gap-6">
                <div>
                  <p className="font-mono text-2xl text-[#F5F3EF] font-light">
                    {currentChapter.metricValue}
                  </p>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.22em] text-[#92949A]">
                    {currentChapter.metricLabel}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-2xl text-[#C8CDD6] font-light">
                    {currentChapter.secondaryValue}
                  </p>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.22em] text-[#92949A]">
                    {currentChapter.secondaryLabel}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Escenario de zoom fijado */}
          <div className="col-span-7 relative h-[640px] rounded-2xl flex items-center justify-center overflow-hidden bg-[#0B0C0F]">
            <img
              ref={watchImgRef}
              src={HERO_MEDIA.flagshipImage}
              alt="Zoom arquitectónico del Souverain Tourbillon X-1"
              className="absolute inset-0 h-full w-full object-cover will-change-transform"
            />
            <img
              ref={macroImgRef}
              src={ATELIER_MEDIA.movementMacro}
              alt="Macro del movimiento suizo expuesto Calibre VC-01"
              className="absolute inset-0 h-full w-full object-cover opacity-0 will-change-transform"
            />

            <div className="absolute bottom-5 left-6 right-6 z-20 flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.24em] text-[#F5F3EF]/75 bg-[#08090B]/70 backdrop-blur-md px-4 py-2.5 rounded-xl">
              <span>CALIBRE VC-01 · SELLO DE GINEBRA</span>
              <Link
                to="/watches/souverain-tourbillon-x1"
                className="text-[#C8CDD6] hover:text-[#E5E9F0] transition-colors"
              >
                Inspeccionar Pieza →
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Versión adaptada para móvil y tablet */}
      <div className="lg:hidden py-24 px-6 sm:px-10 space-y-16">
        <Reveal>
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#C8CDD6] mb-3">
            Ingeniería de Alta Relojería
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-light text-[#F5F3EF]">
            Dentro del Calibre VC-01
          </h2>
        </Reveal>

        <div className="space-y-10">
          <Reveal className="rounded-2xl overflow-hidden bg-[#0D0F13]">
            <img
              src={ATELIER_MEDIA.movementMacro}
              alt="Movimiento mecánico expuesto Calibre VC-01"
              loading="lazy"
              className="w-full aspect-[16/10] object-cover"
            />
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {STORY_CHAPTERS.map((chap, idx) => (
              <Reveal
                key={chap.index}
                delay={idx * 0.1}
                className="p-6 rounded-2xl bg-[#111317]"
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#C8CDD6]">
                  {chap.index} / {chap.eyebrow}
                </span>
                <h3 className="mt-3 font-display text-2xl text-[#F5F3EF] font-light">
                  {chap.title}
                </h3>
                <p className="mt-3 text-sm font-light text-[#92949A] leading-relaxed">
                  {chap.description}
                </p>
                <div className="mt-5 pt-4 border-t border-[#F5F3EF]/[0.07] flex items-baseline justify-between">
                  <span className="font-mono text-base text-[#C8CDD6]">
                    {chap.metricValue}
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.18em] text-[#92949A]">
                    {chap.metricLabel}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
