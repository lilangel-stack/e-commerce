import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { HERO_MEDIA } from '../../data/collections';
import { ATELIER_MEDIA } from '../../data/watches';
import watchAurelia from '../../assets/images/watch-automatic-aurelia.jpg';
import { ScrollRevealText } from '../../components/animations/ScrollRevealText';
import { LuxuryButton } from '../../components/ui/LuxuryButton';

const TIMELINE_CHAPTERS = [
  {
    chapter: 'CAPÍTULO 01',
    year: '1894',
    title: 'El Primer Banco en Rue du Rhône',
    description:
      'Henri Auregan funda un taller independiente de cronómetros de observatorio dedicado a escapes ajustados a mano y pureza arquitectónica.',
    detail: 'Ginebra · Fundación Independiente',
    image: ATELIER_MEDIA.atelierCraft,
    imageAlt: 'Banco artesanal de maestro relojero en Ginebra',
  },
  {
    chapter: 'CAPÍTULO 02',
    year: '1958',
    title: 'Calibre VC-04 Micro-Rotor Ultrafino',
    description:
      'Un innovador micro-rotor integrado al ras alcanza un perfil de movimiento de 3,2 mm sin sacrificar 68 horas de reserva cronométrica.',
    detail: 'Perfil 3,2 mm · 68 Horas de Reserva',
    image: watchAurelia,
    imageAlt: 'Reloj ultrafino Aurelia Perpetual 39',
  },
  {
    chapter: 'CAPÍTULO 03',
    year: '2009',
    title: 'Titanio Aeroespacial y Puentes Calados',
    description:
      'Uniendo el biselado artesanal suizo con arquitectura CNC en titanio grado 5, Maison Auregan presenta sus calibres esqueleto suspendidos.',
    detail: 'Titanio Grado 5 · 312 Componentes',
    image: ATELIER_MEDIA.movementMacro,
    imageAlt: 'Macro de movimiento mecánico calado',
  },
  {
    chapter: 'CAPÍTULO 04',
    year: '2026',
    title: 'Souverain Tourbillon X‑1',
    description:
      'Nuestra jaula de tourbillon volante de 0,29 gramos une puentes en rutenio oscuro, biseles en titanio cepillado y cuatro días de autonomía.',
    detail: 'Jaula 0,29 g · 28.800 alt/h',
    image: HERO_MEDIA.flagshipImage,
    imageAlt: 'Souverain Tourbillon X-1 insignia',
  },
];

function TimelineMilestone({ item, index }) {
  const rowRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ['start 0.85', 'center 0.52'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
  });

  const nodeScale = useTransform(smoothProgress, [0, 1], [0.65, 1.15]);
  const nodeGlowOpacity = useTransform(smoothProgress, [0.15, 0.85], [0, 1]);
  const mediaOpacity = useTransform(smoothProgress, [0, 0.85], [0.18, 1]);
  const mediaY = useTransform(smoothProgress, [0, 1], [34, 0]);
  const mediaScale = useTransform(smoothProgress, [0, 1], [0.95, 1]);
  const yearOpacity = useTransform(smoothProgress, [0, 0.7], [0.16, 1]);

  const isEven = index % 2 === 0;

  return (
    <article
      ref={rowRef}
      className="relative grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center pl-10 md:pl-0 py-14 sm:py-20"
    >
      {/* Nodo central luminoso que se enciende al paso de la línea */}
      <div
        aria-hidden="true"
        className="absolute left-[11px] md:left-1/2 top-16 md:top-1/2 -translate-x-1/2 md:-translate-y-1/2 z-20 flex items-center justify-center"
      >
        <motion.span
          style={{ opacity: nodeGlowOpacity, scale: nodeScale }}
          className="absolute h-9 w-9 rounded-full bg-[#D4AF6A]/25 blur-md"
        />
        <motion.span
          style={{ scale: nodeScale }}
          className="relative flex h-4 w-4 items-center justify-center rounded-full bg-[#08090B] ring-2 ring-[#C8CDD6]/40"
        >
          <motion.span
            style={{ opacity: nodeGlowOpacity }}
            className="h-2 w-2 rounded-full bg-gradient-to-br from-[#F3DFA8] to-[#D4AF6A] shadow-[0_0_12px_rgba(212,175,106,0.9)]"
          />
        </motion.span>
      </div>

      {/* Columna de texto (alterna izquierda / derecha en escritorio) */}
      <div
        className={`md:col-span-5 ${
          isEven
            ? 'md:col-start-1 md:text-right md:pr-6 order-1'
            : 'md:col-start-8 md:text-left md:pl-6 order-1 md:order-2'
        }`}
      >
        <span className="inline-block font-mono text-[10px] uppercase tracking-[0.28em] text-[#C8CDD6]/80 mb-2">
          {item.chapter}
        </span>

        <motion.p
          style={{ opacity: yearOpacity }}
          className="font-display text-6xl sm:text-7xl lg:text-[82px] font-light leading-none tracking-[-0.03em] text-metallic-gradient"
        >
          {item.year}
        </motion.p>

        <ScrollRevealText
          as="h3"
          text={item.title}
          offset={['start 0.88', 'start 0.52']}
          className="mt-4 font-display text-2xl sm:text-3xl lg:text-4xl font-light text-[#F5F3EF] leading-[1.12]"
        />

        <ScrollRevealText
          as="p"
          text={item.description}
          offset={['start 0.88', 'start 0.45']}
          className="mt-4 text-sm sm:text-base font-light text-[#B2B6BF] leading-relaxed"
        />

        <motion.p
          style={{ opacity: nodeGlowOpacity }}
          className="mt-5 font-mono text-[10px] uppercase tracking-[0.24em] text-[#D4AF6A]/90"
        >
          {item.detail}
        </motion.p>
      </div>

      {/* Columna visual complementaria en el lado opuesto */}
      <motion.div
        style={{ opacity: mediaOpacity, y: mediaY, scale: mediaScale }}
        className={`md:col-span-5 will-change-transform ${
          isEven
            ? 'md:col-start-8 md:pl-6 order-2'
            : 'md:col-start-1 md:pr-6 order-2 md:order-1'
        }`}
      >
        <div className="relative aspect-[16/11] rounded-2xl overflow-hidden bg-[#0D0F13] shadow-[0_24px_70px_-20px_rgba(0,0,0,0.9)]">
          <img
            src={item.image}
            alt={item.imageAlt}
            loading="lazy"
            className="h-full w-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08090B]/65 via-transparent to-transparent"
          />
        </div>
      </motion.div>
    </article>
  );
}

export function StoryTimelineSection() {
  const timelineRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 0.72', 'end 0.75'],
  });

  const lineScaleY = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  const tipTop = useTransform(lineScaleY, [0, 1], ['0%', '100%']);

  return (
    <section
      aria-label="Crónica de Innovación en Línea de Tiempo"
      className="relative py-24 sm:py-32 bg-black overflow-hidden"
    >
      <div className="max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-14">
        {/* Encabezado que también se va iluminando con el scroll */}
        <div className="max-w-3xl md:mx-auto md:text-center mb-16 sm:mb-24">
          <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-[#C8CDD6] mb-3">
            Crónica de Innovación
          </p>
          <ScrollRevealText
            as="h2"
            text="Cuatro Capítulos Definitorios"
            offset={['start 0.92', 'start 0.56']}
            className="font-display text-4xl sm:text-5xl lg:text-6xl font-light text-[#F5F3EF] leading-[1.06]"
          />
          <ScrollRevealText
            as="p"
            text="Desciende por nuestra línea del tiempo para ver cómo cada década forjó el carácter mecánico de Maison Auregan."
            offset={['start 0.9', 'start 0.52']}
            className="mt-4 text-sm sm:text-base font-light text-[#92949A] leading-relaxed"
          />
        </div>

        {/* Contenedor de la línea viva + capítulos */}
        <div ref={timelineRef} className="relative">
          {/* Riel base atenuado */}
          <div
            aria-hidden="true"
            className="absolute left-[11px] md:left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2 bg-[#F5F3EF]/[0.08]"
          />

          {/* Haz luminoso que se dibuja en tiempo real con el scroll */}
          <div
            aria-hidden="true"
            className="absolute left-[11px] md:left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2 overflow-visible"
          >
            <motion.div
              style={{ scaleY: lineScaleY }}
              className="h-full w-full origin-top bg-gradient-to-b from-[#C8CDD6] via-[#D4AF6A] to-[#F3DFA8] shadow-[0_0_18px_rgba(212,175,106,0.55)]"
            />
            {/* Punta brillante viajando sobre el trazado */}
            <motion.span
              style={{ top: tipTop }}
              className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 h-3 w-3 rounded-full bg-[#F3DFA8] shadow-[0_0_20px_6px_rgba(212,175,106,0.75)]"
            />
          </div>

          {/* Capítulos */}
          <div className="relative z-10">
            {TIMELINE_CHAPTERS.map((item, idx) => (
              <TimelineMilestone key={item.year} item={item} index={idx} />
            ))}
          </div>
        </div>

        {/* Cierre con CTA */}
        <div className="mt-20 sm:mt-24 text-center">
          <Link to="/watches">
            <LuxuryButton variant="primary" size="lg" className="rounded-full">
              <span>Explorar Relojes</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
            </LuxuryButton>
          </Link>
        </div>
      </div>
    </section>
  );
}
