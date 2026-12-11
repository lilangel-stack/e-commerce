import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { getAllCollections } from '../../services/watchService';
import { SectionHeading } from '../../components/ui/SectionHeading';

export function CollectionsShowcaseSection() {
  const collections = getAllCollections();
  const tourbillon = collections.find((c) => c.slug === 'tourbillon');
  const skeleton = collections.find((c) => c.slug === 'skeleton-watches');
  const automatic = collections.find((c) => c.slug === 'automatic-watches');
  const chronograph = collections.find((c) => c.slug === 'chronograph');
  const limited = collections.find((c) => c.slug === 'limited-editions');

  return (
    <section
      id="collections-showcase"
      className="relative py-24 sm:py-32 lg:py-40 bg-[#08090B]"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
        <SectionHeading
          eyebrow="Cinco Disciplinas Distintas"
          title="Las Colecciones"
          subtitle="Desde automáticos ultrafinos hasta tourbillones volantes que desafían la gravedad y rarezas en carbono forjado: cada disciplina habla su propio lenguaje visual."
          className="mb-16"
        />

        {/* Fila 1: Composición asimétrica monumental */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">
          {/* 1. TOURBILLON */}
          {tourbillon && (
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7"
            >
              <Link
                to={`/watches/categoria/${tourbillon.slug}`}
                className="group relative grid grid-cols-1 sm:grid-cols-12 min-h-[440px] lg:min-h-[490px] rounded-2xl bg-gradient-to-br from-[#0E1320] via-[#0B0D12] to-[#08090B] overflow-hidden transition-all duration-700"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full blur-[110px] opacity-45 group-hover:opacity-80 transition-opacity duration-700"
                  style={{ background: tourbillon.accentGlow }}
                />

                <div className="sm:col-span-6 p-8 sm:p-10 flex flex-col justify-between relative z-10">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#8CAEEB]">
                      {tourbillon.eyebrow} · {tourbillon.count} Piezas
                    </span>
                    <h3 className="mt-4 font-display text-4xl sm:text-5xl font-light text-[#F5F3EF] leading-none">
                      {tourbillon.name}
                    </h3>
                    <p className="mt-3 font-display italic text-lg text-[#C8CDD6]">
                      {tourbillon.tagline}
                    </p>
                    <p className="mt-4 text-sm font-light text-[#92949A] leading-relaxed">
                      {tourbillon.description}
                    </p>
                  </div>

                  <div className="mt-8 pt-6 border-t border-[#F5F3EF]/10 flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#F5F3EF]/75">
                      {tourbillon.caliberHighlight}
                    </span>
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#F5F3EF]/15 group-hover:border-[#C8CDD6] group-hover:bg-[#C8CDD6] group-hover:text-[#08090B] transition-all duration-300">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>

                <div className="sm:col-span-6 relative min-h-[280px] overflow-hidden flex items-center justify-center bg-[#07080B]">
                  <img
                    src={tourbillon.heroImage}
                    alt={tourbillon.name}
                    loading="lazy"
                    className="h-full w-full object-cover object-center transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]"
                  />
                </div>
              </Link>
            </motion.div>
          )}

          {/* 2. RELOJES ESQUELETO */}
          {skeleton && (
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5"
            >
              <Link
                to={`/watches/categoria/${skeleton.slug}`}
                className="group relative flex flex-col justify-end min-h-[440px] lg:min-h-[490px] rounded-2xl bg-[#0B0C10] overflow-hidden transition-all duration-700"
              >
                <img
                  src={skeleton.heroImage}
                  alt={skeleton.name}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#08090B] via-[#08090B]/55 to-transparent"
                />

                <div className="relative z-10 p-8 sm:p-10">
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#C8CDD6]">
                      {skeleton.eyebrow}
                    </span>
                    <span className="font-mono text-[10px] text-[#92949A]">
                      {skeleton.caliberHighlight}
                    </span>
                  </div>
                  <h3 className="font-display text-4xl font-light text-[#F5F3EF]">
                    {skeleton.name}
                  </h3>
                  <p className="mt-2 text-sm font-light text-[#92949A] line-clamp-2">
                    {skeleton.description}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-[#F5F3EF] group-hover:text-[#C8CDD6] transition-colors">
                    Explorar Disciplina <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            </motion.div>
          )}
        </div>

        {/* Fila 2: Tres paneles editoriales distintos */}
        <div className="mt-7 grid grid-cols-1 md:grid-cols-3 gap-7">
          {/* 3. RELOJES AUTOMÁTICOS */}
          {automatic && (
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link
                to={`/watches/categoria/${automatic.slug}`}
                className="group relative flex flex-col justify-between h-full min-h-[460px] rounded-2xl bg-gradient-to-b from-[#14161B] via-[#0D0E11] to-[#08090B] overflow-hidden transition-all duration-700"
              >
                <div className="p-7 pb-0 relative z-10 flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#C8CDD6]">
                    {automatic.eyebrow}
                  </span>
                  <span className="font-mono text-[10px] text-[#92949A]">
                    {automatic.count} Modelos
                  </span>
                </div>

                <div className="relative h-64 w-full overflow-hidden my-2">
                  <img
                    src={automatic.heroImage}
                    alt={automatic.name}
                    loading="lazy"
                    className="h-full w-full object-contain transition-transform duration-1000 group-hover:scale-[1.07]"
                  />
                </div>

                <div className="p-7 pt-2 relative z-10">
                  <h3 className="font-display text-3xl font-light text-[#F5F3EF]">
                    {automatic.name}
                  </h3>
                  <p className="mt-1.5 text-xs font-light text-[#92949A] leading-relaxed">
                    {automatic.tagline} — {automatic.caliberHighlight}.
                  </p>
                  <div className="mt-5 pt-4 border-t border-[#F5F3EF]/[0.08] flex items-center justify-between text-[11px] uppercase tracking-[0.22em] text-[#F5F3EF] group-hover:text-[#C8CDD6] transition-colors">
                    <span>Entrar a la Colección</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </div>
                </div>
              </Link>
            </motion.div>
          )}

          {/* 4. CRONÓGRAFO */}
          {chronograph && (
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link
                to={`/watches/categoria/${chronograph.slug}`}
                className="group relative flex flex-col justify-end h-full min-h-[460px] rounded-2xl bg-[#0B0C0F] overflow-hidden transition-all duration-700"
              >
                <img
                  src={chronograph.heroImage}
                  alt={chronograph.name}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-1000 group-hover:scale-[1.06]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#08090B] via-[#08090B]/60 to-transparent"
                />

                <div className="relative z-10 p-7">
                  <span className="inline-block px-2.5 py-1 mb-3 rounded-full bg-[#08090B]/80 font-mono text-[9px] uppercase tracking-[0.24em] text-[#C8CDD6]">
                    36.000 ALT/H · 5 HZ
                  </span>
                  <h3 className="font-display text-3xl font-light text-[#F5F3EF]">
                    {chronograph.name}
                  </h3>
                  <p className="mt-1.5 text-xs font-light text-[#92949A] leading-relaxed">
                    {chronograph.caliberHighlight}. Precisión en cerámica y titanio.
                  </p>
                  <div className="mt-5 pt-4 border-t border-[#F5F3EF]/[0.08] flex items-center justify-between text-[11px] uppercase tracking-[0.22em] text-[#F5F3EF] group-hover:text-[#C8CDD6] transition-colors">
                    <span>Entrar a la Colección</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </div>
                </div>
              </Link>
            </motion.div>
          )}

          {/* 5. EDICIONES LIMITADAS */}
          {limited && (
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link
                to={`/watches/categoria/${limited.slug}`}
                className="group relative flex flex-col justify-between h-full min-h-[460px] rounded-2xl bg-gradient-to-tr from-[#0B0C0F] via-[#141519] to-[#191C22] overflow-hidden transition-all duration-700"
              >
                <div className="p-7 pb-0 relative z-10 flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#C8CDD6]">
                    {limited.eyebrow}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#08090B]/60 font-mono text-[9px] uppercase tracking-[0.2em] text-[#F2F4F8]">
                    Bóveda 1 / 25
                  </span>
                </div>

                <div className="relative h-64 w-full overflow-hidden my-2">
                  <img
                    src={limited.heroImage}
                    alt={limited.name}
                    loading="lazy"
                    className="h-full w-full object-contain transition-transform duration-1000 group-hover:scale-[1.07]"
                  />
                </div>

                <div className="p-7 pt-2 relative z-10">
                  <h3 className="font-display text-3xl font-light text-metallic-gradient">
                    {limited.name}
                  </h3>
                  <p className="mt-1.5 text-xs font-light text-[#92949A] leading-relaxed">
                    Rarezas en carbono forjado y meteorito Gibeon numeradas a mano.
                  </p>
                  <div className="mt-5 pt-4 border-t border-[#C8CDD6]/15 flex items-center justify-between text-[11px] uppercase tracking-[0.22em] text-[#E5E9F0] group-hover:text-[#F5F3EF] transition-colors">
                    <span>Abrir Bóveda</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </div>
                </div>
              </Link>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
