import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { getFeaturedWatches } from '../../services/watchService';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { WatchCard } from '../../components/products/WatchCard';
import { Reveal } from '../../components/animations/Reveal';

export function FeaturedCollectionSection() {
  const featuredWatches = getFeaturedWatches();

  return (
    <section
      id="featured-collection"
      className="relative py-24 sm:py-32 lg:py-36 bg-[#08090B]"
    >
      <div className="max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <SectionHeading
            eyebrow="Curado por el Atelier"
            title="COLECCIÓN DESTACADA"
            subtitle="Seis siluetas horológicas definitorias: diseñadas en nuestra manufactura, numeradas individualmente y probadas en cinco posiciones en Ginebra."
          />

          <Reveal delay={0.15}>
            <Link
              to="/watches"
              className="group inline-flex items-center gap-3 text-xs uppercase tracking-[0.24em] text-[#C8CDD6] hover:text-[#F2F4F8] transition-colors pb-1 border-b border-[#C8CDD6]/40 hover:border-[#F2F4F8]"
            >
              <span>Ver Todos los Relojes</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={1.5}
              />
            </Link>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredWatches.map((watch, index) => (
            <WatchCard key={watch.id} watch={watch} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
