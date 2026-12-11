import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ATELIER_MEDIA } from '../../data/watches';
import { Reveal } from '../../components/animations/Reveal';
import { ParallaxMedia } from '../../components/animations/ParallaxMedia';
import { LuxuryButton } from '../../components/ui/LuxuryButton';
import { useUIStore } from '../../store/useUIStore';

const HERITAGE_PILLARS = [
  { value: '1894', label: 'Fundada en Ginebra' },
  { value: '312', label: 'Piezas Acabadas a Mano' },
  { value: '180+', label: 'Horas por Calibre' },
  { value: '10 Años', label: 'Garantía Maison' },
];

export function MaisonHeritageSection() {
  const openConcierge = useUIStore((state) => state.openConcierge);

  return (
    <section className="relative py-24 sm:py-32 lg:py-40 bg-[#08090B] overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Imagen parallax del taller */}
          <div className="lg:col-span-6">
            <ParallaxMedia className="aspect-[4/3] rounded-2xl bg-[#0D0F13]">
              <img
                src={ATELIER_MEDIA.atelierCraft}
                alt="Maestro relojero ensamblando un volante dorado en nuestro taller de Ginebra"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </ParallaxMedia>
          </div>

          {/* Narrativa editorial */}
          <div className="lg:col-span-6 space-y-7">
            <Reveal>
              <div className="flex items-center gap-3 mb-4">
                <span className="h-[1px] w-7 bg-[#C8CDD6]" />
                <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-[#C8CDD6]">
                  Manufactura de Ginebra
                </span>
              </div>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-light text-[#F5F3EF] leading-[1.06]">
                Hecho a Mano.{' '}
                <span className="italic text-[#E5E9F0]">Diseñado para Siglos.</span>
              </h2>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="text-sm sm:text-base font-light text-[#92949A] leading-relaxed">
                Bajo una sola lámpara cálida en Rue du Rhône, un único relojero ensambla, regula y firma cada calibre de Maison Valencourt desde el primer puente hasta el sellado final del zafiro. Sin líneas de montaje. Sin concesiones.
              </p>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 py-7">
                {HERITAGE_PILLARS.map((item) => (
                  <div key={item.label}>
                    <p className="font-display text-3xl sm:text-4xl font-light text-[#C8CDD6]">
                      {item.value}
                    </p>
                    <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-[#92949A]">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.24} className="flex flex-wrap items-center gap-4 pt-2">
              <Link to="/our-story">
                <LuxuryButton variant="outline" className="rounded-full">
                  <span>Descubrir Nuestra Historia</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                </LuxuryButton>
              </Link>
              <LuxuryButton
                variant="obsidian"
                onClick={openConcierge}
                className="rounded-full"
              >
                Cita en Salón Privado
              </LuxuryButton>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
