import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ATELIER_MEDIA } from '../../data/watches';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { PageTransition } from '../../components/animations/PageTransition';
import { Reveal } from '../../components/animations/Reveal';
import { ParallaxMedia } from '../../components/animations/ParallaxMedia';
import { ScrollVideoStory } from './ScrollVideoStory';
import { LuxuryButton } from '../../components/ui/LuxuryButton';

const MILESTONES = [
  {
    year: '1894',
    title: 'El Primer Banco en Rue du Rhône',
    description:
      'Henri Valencourt funda un taller independiente de cronómetros de observatorio dedicado a escapes ajustados a mano y pureza arquitectónica.',
  },
  {
    year: '1958',
    title: 'Calibre VC-04 Micro-Rotor Ultrafino',
    description:
      'Un innovador micro-rotor integrado al ras alcanza un perfil de movimiento de 3,2 mm sin sacrificar 68 horas de reserva cronométrica.',
  },
  {
    year: '2009',
    title: 'Titanio Aeroespacial y Puentes Calados',
    description:
      'Uniendo el biselado artesanal suizo con arquitectura CNC en titanio grado 5, Maison Valencourt presenta sus calibres esqueleto suspendidos.',
  },
  {
    year: '2026',
    title: 'Souverain Tourbillon X‑1',
    description:
      'Nuestra jaula de tourbillon volante de 0,29 gramos une puentes en rutenio oscuro, biseles en titanio cepillado y cuatro días de autonomía.',
  },
];

export function OurStoryPage() {
  useDocumentTitle(
    'Nuestra Historia',
    'Dentro de Maison Valencourt Genève — 130 años de alta relojería suiza independiente, calibres acabados a mano y minimalismo escultórico.'
  );

  return (
    <PageTransition>
      {/* Película inicial silenciosa controlada por scroll */}
      <ScrollVideoStory />

      {/* Manifiesto editorial y díptico del atelier */}
      <section className="relative -mt-20 pt-28 sm:pt-36 pb-24 sm:pb-32 bg-gradient-to-b from-transparent via-[#08090B] to-[#08090B] overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 70% 60% at 50% 18%, rgba(200,205,214,0.11) 0%, rgba(8,9,11,0) 70%)',
          }}
        />
        <div className="relative z-10 max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <Reveal className="max-w-4xl">
            <div className="flex items-center gap-3 mb-5">
              <span className="h-[1px] w-8 bg-[#C8CDD6]" />
              <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-[#C8CDD6]">
                Manufactura de Ginebra · 1894
              </span>
            </div>
            <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl font-light text-[#F5F3EF] leading-[1.03]">
              Silencio, Precisión y{' '}
              <span className="italic text-metallic-gradient">Permanencia Mecánica</span>
            </h2>
            <p className="mt-7 max-w-2xl text-base sm:text-lg font-light text-[#92949A] leading-relaxed">
              Creamos menos de cuatrocientos relojes cada año. Cada puente se bisela a mano, cada jaula de tourbillon se equilibra bajo la lupa de un único maestro relojero y cada silueta se concibe para trascender el tiempo.
            </p>
          </Reveal>

          <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-7">
            <div className="lg:col-span-7">
              <ParallaxMedia className="aspect-[16/10] rounded-2xl">
                <img
                  src={ATELIER_MEDIA.atelierCraft}
                  alt="Banco de maestro relojero en Ginebra"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </ParallaxMedia>
            </div>
            <div className="lg:col-span-5">
              <ParallaxMedia className="aspect-[16/10] lg:aspect-auto lg:h-full rounded-2xl">
                <img
                  src={ATELIER_MEDIA.movementMacro}
                  alt="Macro de movimiento mecánico expuesto"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </ParallaxMedia>
            </div>
          </div>
        </div>
      </section>

      {/* Línea cronológica */}
      <section className="py-24 sm:py-32 bg-[#08090B]">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <Reveal className="mb-16">
            <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-[#C8CDD6] mb-3">
              Crónica de Innovación
            </p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-light text-[#F5F3EF]">
              Cuatro Capítulos Definitorios
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-7">
            {MILESTONES.map((item, idx) => (
              <Reveal
                key={item.year}
                delay={idx * 0.1}
                className="p-7 rounded-2xl bg-[#0E1014] flex flex-col justify-between"
              >
                <div>
                  <span className="font-display text-5xl font-light text-[#C8CDD6]">
                    {item.year}
                  </span>
                  <h3 className="mt-5 font-display text-2xl font-light text-[#F5F3EF] leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm font-light text-[#92949A] leading-relaxed">
                    {item.description}
                  </p>
                </div>
                <div className="mt-8 h-[1px] w-12 bg-[#C8CDD6]/40" />
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-20 text-center">
            <Link to="/watches">
              <LuxuryButton variant="primary" size="lg" className="rounded-full">
                <span>Explorar Relojes</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
              </LuxuryButton>
            </Link>
          </Reveal>
        </div>
      </section>
    </PageTransition>
  );
}
