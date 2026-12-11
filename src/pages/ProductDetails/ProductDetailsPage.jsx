import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ChevronRight,
  Plus,
  Minus,
  ShieldCheck,
  Award,
  Sparkles,
  Layers,
  Cog,
  Compass,
} from 'lucide-react';
import {
  getWatchBySlug,
  getRelatedWatches,
  formatPrice,
} from '../../services/watchService';
import { ATELIER_MEDIA } from '../../data/watches';
import { useCartStore } from '../../store/useCartStore';
import { useUIStore } from '../../store/useUIStore';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { PageTransition } from '../../components/animations/PageTransition';
import { Reveal } from '../../components/animations/Reveal';
import { ParallaxMedia } from '../../components/animations/ParallaxMedia';
import { WatchZoomStage } from '../../components/products/WatchZoomStage';
import { WatchCard } from '../../components/products/WatchCard';
import { LuxuryButton } from '../../components/ui/LuxuryButton';
import { MorphAddToCartButton } from '../../components/ui/MorphAddToCartButton';

export function ProductDetailsPage() {
  const { slug } = useParams();
  const watch = getWatchBySlug(slug);
  const relatedWatches = getRelatedWatches(slug, 3);

  const [quantity, setQuantity] = useState(1);

  const addItem = useCartStore((state) => state.addItem);
  const openCart = useUIStore((state) => state.openCart);
  const showToast = useUIStore((state) => state.showToast);

  useEffect(() => {
    setQuantity(1);
  }, [slug]);

  useDocumentTitle(
    watch ? watch.name : 'Pieza No Encontrada',
    watch ? watch.shortDescription : 'Maison Valencourt Alta Relojería'
  );

  if (!watch) {
    return (
      <PageTransition>
        <section className="min-h-[75vh] flex flex-col items-center justify-center px-6 pt-32 text-center">
          <p className="font-mono text-xs uppercase tracking-[0.28em] text-[#C8CDD6]">
            Aviso de Archivo
          </p>
          <h1 className="mt-4 font-display text-5xl font-light text-[#F5F3EF]">
            Pieza No Encontrada
          </h1>
          <p className="mt-4 max-w-md text-sm text-[#92949A]">
            Es posible que la referencia solicitada ya no forme parte de nuestra asignación actual de atelier.
          </p>
          <div className="mt-8">
            <Link to="/watches">
              <LuxuryButton variant="primary" className="rounded-full">
                Explorar Relojes
              </LuxuryButton>
            </Link>
          </div>
        </section>
      </PageTransition>
    );
  }

  const handleAddToCart = () => {
    addItem(watch, quantity);
    showToast(
      quantity > 1 ? `${quantity} × ${watch.name}` : watch.name,
      `${formatPrice(watch.price * quantity)} · Envío Asegurado`,
      watch.image
    );
  };

  const specs = [
    { label: 'Material de la Caja', value: watch.material },
    { label: 'Movimiento', value: watch.movement },
    { label: 'Tipo de Movimiento', value: watch.movementType },
    { label: 'Diámetro', value: watch.diameter },
    { label: 'Resistencia al Agua', value: watch.waterResistance },
    { label: 'Reserva de Marcha', value: watch.powerReserve },
    { label: 'Frecuencia', value: watch.frequency },
    { label: 'Disponibilidad', value: watch.availability, highlight: true },
  ];

  const storyPillars = [
    {
      icon: Compass,
      eyebrow: '01 / INSPIRACIÓN',
      title: 'Génesis Arquitectónica',
      copy: watch.storytelling.inspiration,
    },
    {
      icon: Cog,
      eyebrow: '02 / INGENIERÍA',
      title: 'Precisión Cronométrica',
      copy: watch.storytelling.engineering,
    },
    {
      icon: Layers,
      eyebrow: '03 / FABRICACIÓN',
      title: 'Acabado Manual en Ginebra',
      copy: watch.storytelling.craftsmanship,
    },
  ];

  return (
    <PageTransition>
      {/* Escenario principal del reloj */}
      <section className="relative pt-28 sm:pt-32 pb-20 lg:pb-28 bg-[#08090B]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 right-0 h-[620px]"
          style={{
            background:
              'radial-gradient(ellipse 60% 55% at 28% 26%, rgba(200,205,214,0.12) 0%, rgba(44,82,158,0.08) 42%, rgba(8,9,11,0) 75%)',
          }}
        />

        <div className="relative z-10 max-w-[1380px] mx-auto px-6 sm:px-10 lg:px-14">
          {/* Ruta de navegación */}
          <nav
            aria-label="Ruta de navegación"
            className="flex flex-wrap items-center gap-2 text-[11px] font-mono uppercase tracking-[0.22em] text-[#92949A] mb-8"
          >
            <Link to="/" className="hover:text-[#F5F3EF] transition-colors">
              Maison
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-[#92949A]/50" />
            <Link
              to={`/watches/categoria/${watch.collectionId}`}
              className="hover:text-[#F5F3EF] transition-colors"
            >
              {watch.collectionName}
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-[#92949A]/50" />
            <span className="text-[#C8CDD6]">{watch.name}</span>
          </nav>

          {/* Presentación en 2 columnas */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14 items-start">
            {/* Izquierda: Visor fotográfico, galería y lupa */}
            <div className="lg:col-span-7 lg:sticky lg:top-24">
              <WatchZoomStage key={watch.id} gallery={watch.gallery} watchName={watch.name} />
            </div>

            {/* Derecha: Menú de compra y especificaciones */}
            <div className="lg:col-span-5 space-y-6">
              {/* Tarjeta de encabezado */}
              <div className="p-6 sm:p-7 rounded-2xl bg-[#0D0F13]/85">
                <div className="flex flex-wrap items-center gap-3 mb-3.5">
                  <span className="px-3 py-1 rounded-full bg-[#15171B] border border-[#C8CDD6]/30 font-mono text-[10px] uppercase tracking-[0.22em] text-[#C8CDD6]">
                    {watch.badge}
                  </span>
                  <span className="font-mono text-[11px] tracking-[0.2em] text-[#92949A]">
                    {watch.reference}
                  </span>
                </div>

                <h1 className="font-display text-4xl sm:text-5xl font-light text-[#F5F3EF] leading-[1.05]">
                  {watch.name}
                </h1>

                <div className="mt-5 flex flex-wrap items-baseline justify-between gap-4 pb-5 border-b border-[#F5F3EF]/10">
                  <p className="font-display text-3xl sm:text-4xl font-light text-[#E5E9F0]">
                    {formatPrice(watch.price)}
                  </p>
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#15171B]/90 text-[11px] font-mono text-[#F5F3EF]/85">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.8)]" />
                    {watch.availability}
                  </span>
                </div>

                <p className="mt-5 text-sm font-light text-[#92949A] leading-relaxed">
                  {watch.description}
                </p>
              </div>

              {/* Bloque de compra y botón Morph-to-Loader */}
              <div className="p-6 sm:p-7 rounded-2xl bg-[#101217] shadow-[0_20px_50px_-24px_rgba(0,0,0,0.9)] space-y-5">
                <div className="flex items-center justify-between pb-4 border-b border-[#F5F3EF]/[0.08]">
                  <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#C8CDD6]">
                    Cantidad
                  </span>
                  <div className="inline-flex items-center rounded-full border border-[#F5F3EF]/20 bg-[#08090B] overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      aria-label="Reducir cantidad"
                      className="px-3.5 py-2 text-[#92949A] hover:text-[#F5F3EF] hover:bg-[#15171B] transition-colors"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="px-4 font-mono text-sm text-[#F5F3EF] min-w-[40px] text-center">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.min(5, q + 1))}
                      aria-label="Aumentar cantidad"
                      className="px-3.5 py-2 text-[#92949A] hover:text-[#F5F3EF] hover:bg-[#15171B] transition-colors"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-3">
                  <MorphAddToCartButton onAdd={handleAddToCart} />

                  <LuxuryButton
                    variant="outline"
                    size="md"
                    onClick={openCart}
                    className="w-full sm:w-auto h-[52px] rounded-full border-[#F5F3EF]/24 hover:border-[#C8CDD6]"
                  >
                    Ver Bolsa
                  </LuxuryButton>
                </div>

                <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3 text-[11px] text-[#92949A]">
                  <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-[#0A0C10]/70">
                    <ShieldCheck className="h-4 w-4 text-[#C8CDD6] shrink-0" strokeWidth={1.4} />
                    <span>Garantía Ginebra 10 Años</span>
                  </div>
                  <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-[#0A0C10]/70">
                    <Award className="h-4 w-4 text-[#C8CDD6] shrink-0" strokeWidth={1.4} />
                    <span>Envío Blindado Asegurado</span>
                  </div>
                </div>
              </div>

              {/* Especificaciones técnicas */}
              <div className="p-6 sm:p-7 rounded-2xl bg-[#0D0F13]/85">
                <div className="flex items-center gap-2.5 mb-4">
                  <Sparkles className="h-3.5 w-3.5 text-[#C8CDD6]" strokeWidth={1.5} />
                  <h2 className="font-mono text-[11px] uppercase tracking-[0.28em] text-[#C8CDD6]">
                    Especificaciones Técnicas
                  </h2>
                </div>

                <dl className="divide-y divide-[#F5F3EF]/[0.08]">
                  {specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="py-3 flex items-baseline justify-between gap-4 text-sm first:pt-1 last:pb-0"
                    >
                      <dt className="text-[11px] uppercase tracking-[0.18em] text-[#92949A] shrink-0">
                        {spec.label}
                      </dt>
                      <dd
                        className={`text-right font-light ${
                          spec.highlight ? 'text-[#C8CDD6]' : 'text-[#F5F3EF]'
                        }`}
                      >
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Storytelling: Inspiración, Ingeniería y Fabricación */}
      <section className="relative py-24 sm:py-32 bg-[#08090B] overflow-hidden">
        <div className="max-w-[1380px] mx-auto px-6 sm:px-10 lg:px-14">
          <Reveal className="max-w-3xl mb-16">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[1px] w-7 bg-[#C8CDD6]" />
              <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-[#C8CDD6]">
                La Monografía Horológica
              </span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-light text-[#F5F3EF] leading-[1.06]">
              Inspiración, Ingeniería y{' '}
              <span className="italic text-[#E5E9F0]">Artesanía de Ginebra</span>
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 mb-16">
            {storyPillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.eyebrow}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.75, delay: idx * 0.1 }}
                  className="p-8 rounded-2xl bg-gradient-to-b from-[#13151A] to-[#0B0C0F] flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#C8CDD6]">
                        {pillar.eyebrow}
                      </span>
                      <Icon className="h-5 w-5 text-[#C8CDD6]/75" strokeWidth={1.3} />
                    </div>
                    <h3 className="font-display text-3xl font-light text-[#F5F3EF]">
                      {pillar.title}
                    </h3>
                    <p className="mt-4 text-sm font-light text-[#92949A] leading-relaxed">
                      {pillar.copy}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
            <ParallaxMedia className="aspect-[16/10] rounded-2xl bg-[#0B0C0F]">
              <img
                src={ATELIER_MEDIA.movementMacro}
                alt={`Detalle macro de ${watch.movement}`}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </ParallaxMedia>
            <ParallaxMedia className="aspect-[16/10] rounded-2xl bg-[#0B0C0F]">
              <img
                src={ATELIER_MEDIA.atelierCraft}
                alt="Ensamblaje artesanal en nuestro atelier de Ginebra"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </ParallaxMedia>
          </div>
        </div>
      </section>

      {/* Piezas relacionadas */}
      <section className="py-24 bg-[#08090B]">
        <div className="max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-14">
          <Reveal className="flex items-end justify-between gap-6 mb-12">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#C8CDD6] mb-2">
                Seguir Explorando
              </p>
              <h2 className="font-display text-4xl sm:text-5xl font-light text-[#F5F3EF]">
                Piezas Complementarias
              </h2>
            </div>
            <Link
              to="/watches"
              className="hidden sm:inline-block text-xs uppercase tracking-[0.22em] text-[#C8CDD6] hover:text-[#F2F4F8] transition-colors"
            >
              Ver Todo →
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedWatches.map((item, idx) => (
              <WatchCard key={item.id} watch={item} index={idx} />
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
