import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { PageTransition } from '../../components/animations/PageTransition';
import { HeroSection } from './HeroSection';
import { BrandMarqueeSection } from './BrandMarqueeSection';
import { CalibreStorySection } from './CalibreStorySection';
import { FeaturedCollectionSection } from './FeaturedCollectionSection';
import { CollectionsShowcaseSection } from './CollectionsShowcaseSection';
import { MaisonHeritageSection } from './MaisonHeritageSection';

export function HomePage() {
  useDocumentTitle(
    'Alta Relojería y Relojes de Lujo',
    'Descubre Maison Valencourt Genève. Alta relojería suiza independiente con piezas Tourbillon, Esqueleto, Cronógrafo, Automáticos y Ediciones Limitadas.'
  );

  return (
    <PageTransition>
      <HeroSection />
      <BrandMarqueeSection />
      <CalibreStorySection />
      <FeaturedCollectionSection />
      <CollectionsShowcaseSection />
      <MaisonHeritageSection />
    </PageTransition>
  );
}
