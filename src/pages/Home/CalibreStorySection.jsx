import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { HERO_MEDIA } from '../../data/collections';
import { ATELIER_MEDIA } from '../../data/watches';
import watchSkeletonObsidian from '../../assets/images/watch-skeleton-obsidian.jpg';
import watchLimitedMoonphase from '../../assets/images/watch-limited-moonphase.jpg';
import watchChronoEmerald from '../../assets/images/watch-chrono-emerald.jpg';
import { Reveal } from '../../components/animations/Reveal';

const LOWER_GRID_ITEMS = [
  {
    index: '04',
    eyebrow: 'TRANSPARENCIA CALADA',
    title: 'Carbono Forjado y Espiral Cobalto',
    metric: '72 Horas · 4 Hz',
    image: watchSkeletonObsidian,
    alt: 'Eclipse Carbon Skeleton en carbono forjado',
    to: '/watches/eclipse-carbon-skeleton',
  },
  {
    index: '05',
    eyebrow: 'COMPLICACIÓN ASTRONÓMICA',
    title: 'Aventurina Estrellada y Fase Lunar',
    metric: 'Platino 950 · 1 / 15',
    image: watchLimitedMoonphase,
    alt: 'Lunaris Phase 1/15 en platino y aventurina',
    to: '/watches/lunaris-phase-15',
  },
  {
    index: '06',
    eyebrow: 'CRONÓGRAFO 5 HZ',
    title: 'Esmeralda Rayos de Sol al Décimo',
    metric: '36.000 alt/h · 100 m',
    image: watchChronoEmerald,
    alt: 'Aetheris Chrono Verde en acero 904L',
    to: '/watches/aetheris-chrono-verde',
  },
];

export function CalibreStorySection() {
  return (
    <section
      aria-label="Ingeniería y Arquitectura Horológica"
      className="relative py-24 sm:py-32 lg:py-36 bg-[#08090B] overflow-hidden"
    >
      <div className="max-w-[1380px] mx-auto px-6 sm:px-10 lg:px-14">
        {/* Encabezado de la sección */}
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[1px] w-7 bg-[#C8CDD6]/70" />
              <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-[#C8CDD6]">
                Ingeniería Auregan · Ginebra
              </span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-light text-[#F5F3EF] leading-[1.05]">
              Arquitectura de Precisión
            </h2>
          </div>

          <p className="max-w-sm text-sm font-light text-[#92949A] leading-relaxed">
            Desde el fresado en titanio aeroespacial hasta el biselado manual de cada puente: descubre las capas que definen cada calibre.
          </p>
        </Reveal>

        {/* Bento Display Grid de 12 columnas con distintas fotografías de estudio y macro */}
        <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-5 lg:gap-6">
          {/* 01 — Tarjeta Protagonista Grande (7 cols × 2 filas) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-6 lg:col-span-7 lg:row-span-2"
          >
            <Link
              to="/watches/souverain-tourbillon-x1"
              className="group relative flex flex-col justify-between h-full min-h-[460px] lg:min-h-[600px] rounded-2xl bg-[#0D0F13] overflow-hidden shadow-luxury-card"
            >
              <img
                src={HERO_MEDIA.flagshipImage}
                alt="Souverain Tourbillon X-1 en titanio grado 5"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#08090B] via-[#08090B]/40 to-[#08090B]/20"
              />

              {/* Etiqueta superior */}
              <div className="relative z-10 flex items-center justify-between p-6 sm:p-8">
                <span className="px-3 py-1 rounded-full bg-[#08090B]/65 backdrop-blur-md font-mono text-[10px] uppercase tracking-[0.26em] text-[#C8CDD6]">
                  01 / Arquitectura de Caja
                </span>
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#08090B]/60 backdrop-blur-md text-[#F5F3EF] group-hover:bg-[#F5F3EF] group-hover:text-[#08090B] transition-all duration-300">
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
                </span>
              </div>

              {/* Contenido inferior */}
              <div className="relative z-10 p-6 sm:p-8 lg:p-10 mt-auto">
                <h3 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-light text-[#F5F3EF] leading-[1.06] max-w-lg">
                  Fresada en Titanio Aeroespacial Grado 5
                </h3>
                <p className="mt-3 max-w-md text-sm font-light text-[#C8CDD6]/80 leading-relaxed">
                  Cada plano octogonal se mecaniza con una tolerancia de cinco micras, cepillado a mano y rematado con biseles pulidos a espejo.
                </p>

                <div className="mt-6 pt-5 border-t border-[#F5F3EF]/10 flex flex-wrap items-center gap-8">
                  <div>
                    <p className="font-mono text-lg text-[#F5F3EF] font-light">41,5 mm</p>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#92949A]">
                      Diámetro Escultórico
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-lg text-[#C8CDD6] font-light">9,4 mm</p>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#92949A]">
                      Perfil Ultrafino
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-lg text-[#F5F3EF] font-light">0,29 g</p>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#92949A]">
                      Jaula Tourbillon
                    </p>
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>

          {/* 02 — Macro Calibre (5 cols × 1 fila) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.8, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-3 lg:col-span-5"
          >
            <Link
              to="/watches/calibre-x09-openworked"
              className="group relative flex flex-col justify-end h-full min-h-[285px] rounded-2xl bg-[#0D0F13] overflow-hidden shadow-luxury-card"
            >
              <img
                src={ATELIER_MEDIA.movementMacro}
                alt="Macro del calibre mecánico suizo expuesto"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#08090B] via-[#08090B]/55 to-transparent"
              />

              <div className="relative z-10 p-6 sm:p-7">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#C8CDD6]">
                    02 / Macro Calibre
                  </span>
                  <span className="font-mono text-[10px] text-[#F5F3EF]/75">
                    312 Piezas · 33 Rubíes
                  </span>
                </div>
                <h3 className="font-display text-2xl sm:text-[26px] font-light text-[#F5F3EF] leading-snug">
                  180 Horas de Acabado Manual
                </h3>
                <p className="mt-1.5 text-xs font-light text-[#92949A] leading-relaxed">
                  Puentes en rutenio oscuro con Côtes de Genève, tornillos azulados al fuego y reserva de 78 horas.
                </p>
              </div>
            </Link>
          </motion.div>

          {/* 03 — Taller de Ginebra (5 cols × 1 fila) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.8, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-3 lg:col-span-5"
          >
            <Link
              to="/our-story"
              className="group relative flex flex-col justify-end h-full min-h-[285px] rounded-2xl bg-[#0D0F13] overflow-hidden shadow-luxury-card"
            >
              <img
                src={ATELIER_MEDIA.atelierCraft}
                alt="Maestro relojero ensamblando un calibre en Ginebra"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#08090B] via-[#08090B]/55 to-transparent"
              />

              <div className="relative z-10 p-6 sm:p-7">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#C8CDD6]">
                    03 / Atelier Ginebra
                  </span>
                  <span className="font-mono text-[10px] text-[#F5F3EF]/75">
                    5 Posiciones · 28.800 alt/h
                  </span>
                </div>
                <h3 className="font-display text-2xl sm:text-[26px] font-light text-[#F5F3EF] leading-snug">
                  Regulado Bajo la Lupa de un Solo Maestro
                </h3>
                <p className="mt-1.5 text-xs font-light text-[#92949A] leading-relaxed">
                  Ensamblado, calibrado y firmado individualmente en nuestro taller independiente desde 1894.
                </p>
              </div>
            </Link>
          </motion.div>

          {/* Fila inferior de 3 tarjetas visuales (4 cols cada una) */}
          {LOWER_GRID_ITEMS.map((item, idx) => (
            <motion.div
              key={item.index}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.78,
                delay: 0.08 * idx,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="md:col-span-2 lg:col-span-4"
            >
              <Link
                to={item.to}
                className="group relative flex flex-col justify-end h-full min-h-[340px] sm:min-h-[360px] rounded-2xl bg-[#0D0F13] overflow-hidden shadow-luxury-card"
              >
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#08090B] via-[#08090B]/55 to-transparent"
                />

                <div className="relative z-10 p-6">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-[#C8CDD6]">
                      {item.index} / {item.eyebrow}
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 text-[#C8CDD6]/70 group-hover:text-[#F5F3EF] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      strokeWidth={1.5}
                    />
                  </div>
                  <h3 className="font-display text-2xl font-light text-[#F5F3EF] leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#92949A]">
                    {item.metric}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
