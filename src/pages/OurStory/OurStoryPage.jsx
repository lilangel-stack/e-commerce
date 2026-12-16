import { ATELIER_MEDIA } from '../../data/watches';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { PageTransition } from '../../components/animations/PageTransition';
import { ParallaxMedia } from '../../components/animations/ParallaxMedia';
import { ScrollRevealText } from '../../components/animations/ScrollRevealText';
import { ScrollVideoStory } from './ScrollVideoStory';
import { StoryTimelineSection } from './StoryTimelineSection';

export function OurStoryPage() {
  useDocumentTitle(
    'Nuestra Historia',
    'Dentro de Maison Auregan Genève — 130 años de alta relojería suiza independiente, calibres acabados a mano y minimalismo escultórico.'
  );

  return (
    <PageTransition>
      {/* Película inicial silenciosa controlada por scroll */}
      <ScrollVideoStory />

      {/* Manifiesto editorial centrado sobre fondo negro puro con tipografía serif editorial */}
      <section className="relative pt-28 sm:pt-36 pb-20 sm:pb-28 bg-black overflow-hidden">
        <div className="relative z-10 max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
            <div className="flex items-center justify-center gap-3.5 mb-6">
              <span className="h-[1px] w-8 bg-[#C8CDD6]/70" />
              <span className="font-mono text-[11px] uppercase tracking-[0.32em] text-[#C8CDD6]">
                Manufactura de Ginebra · 1894
              </span>
              <span className="h-[1px] w-8 bg-[#C8CDD6]/70" />
            </div>

            <ScrollRevealText
              as="h2"
              text="Silencio, Precisión y Permanencia Mecánica"
              highlightWords={['Permanencia', 'Mecánica']}
              offset={['start 0.9', 'start 0.48']}
              className="font-editorial text-5xl sm:text-7xl lg:text-[84px] font-light text-[#F5F3EF] leading-[1.02] tracking-[-0.01em]"
            />

            <ScrollRevealText
              as="p"
              text="Creamos menos de cuatrocientos relojes cada año. Cada puente se bisela a mano, cada jaula de tourbillon se equilibra bajo la lupa de un único maestro relojero y cada silueta se concibe para trascender el tiempo."
              offset={['start 0.9', 'start 0.42']}
              className="mt-8 max-w-2xl mx-auto font-editorial text-xl sm:text-2xl font-light text-[#C8CDD6] leading-relaxed"
            />
          </div>

          <div className="mt-16 sm:mt-20 grid grid-cols-1 lg:grid-cols-12 gap-7">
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

      {/* Línea de tiempo viva trazada y revelada en tiempo real con el scroll */}
      <StoryTimelineSection />
    </PageTransition>
  );
}
