import { Link } from 'react-router-dom';
import { COLLECTIONS } from '../../data/collections';
import { useUIStore } from '../../store/useUIStore';

export function Footer() {
  const openConcierge = useUIStore((state) => state.openConcierge);

  return (
    <footer className="relative bg-[#08090B] pt-24 pb-12 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 pb-20">
          {/* Columna de Marca */}
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center gap-3.5">
              <img
                src="/logo.png"
                alt="Logo de Auregan Genève"
                className="h-14 w-14 object-contain shrink-0"
              />
              <div>
                <span className="font-display text-2xl tracking-[0.3em] text-[#F5F3EF]">
                  AUREGAN
                </span>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.34em] text-[#C8CDD6]">
                  Manufactura Relojera · Ginebra
                </p>
              </div>
            </div>
            <p className="text-sm font-light text-[#92949A] leading-relaxed max-w-sm">
              Alta relojería suiza independiente creada en asignaciones anuales limitadas. Cada calibre es concebido, terminado a mano y regulado en nuestro atelier de Ginebra.
            </p>
            <p className="font-mono text-[11px] text-[#92949A]/80">
              Rue du Rhône 42 · 1204 Ginebra, Suiza
            </p>
          </div>

          {/* Categorías de Relojes */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.28em] text-[#C8CDD6] mb-5">
              Relojes
            </h3>
            <ul className="space-y-3 text-sm font-light text-[#92949A]">
              {COLLECTIONS.map((col) => (
                <li key={col.slug}>
                  <Link
                    to={`/watches/categoria/${col.slug}`}
                    className="hover:text-[#F5F3EF] transition-colors"
                  >
                    {col.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* La Maison */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.28em] text-[#C8CDD6] mb-5">
              La Maison
            </h3>
            <ul className="space-y-3 text-sm font-light text-[#92949A]">
              <li>
                <Link to="/" className="hover:text-[#F5F3EF] transition-colors">
                  Inicio
                </Link>
              </li>
              <li>
                <Link to="/our-story" className="hover:text-[#F5F3EF] transition-colors">
                  Nuestra Historia
                </Link>
              </li>
              <li>
                <Link to="/watches" className="hover:text-[#F5F3EF] transition-colors">
                  Todos los Relojes
                </Link>
              </li>
              <li>
                <Link to="/cart" className="hover:text-[#F5F3EF] transition-colors">
                  Bolsa de Adquisición
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={openConcierge}
                  className="hover:text-[#F5F3EF] transition-colors text-left"
                >
                  Cita en Salón Privado
                </button>
              </li>
            </ul>
          </div>

          {/* Privilegios */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.28em] text-[#C8CDD6] mb-5">
              Privilegios de Coleccionista
            </h3>
            <ul className="space-y-3 text-sm font-light text-[#92949A]">
              <li>Garantía Internacional de Calibre por 10 Años</li>
              <li>Envío Blindado Asegurado de Cortesía</li>
              <li>Sello Cronométrico del Observatorio de Ginebra</li>
              <li>Servicio de Mantenimiento Vitalicio en Atelier</li>
            </ul>
          </div>
        </div>

        {/* Marca de agua monumental */}
        <div className="py-12 select-none pointer-events-none flex justify-center overflow-hidden">
          <p className="font-display text-[clamp(2.5rem,9.5vw,9.5rem)] leading-none tracking-[0.2em] pl-[0.2em] text-[#F5F3EF]/[0.04] whitespace-nowrap">
            AUREGAN
          </p>
        </div>

        {/* Barra inferior */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono text-[#92949A]/70 tracking-wider">
          <p>© {new Date().getFullYear()} fundadores: Angel Florez , Gaypriel de la rosca. TODOS LOS DERECHOS RESERVADOS.</p>
          <p className="uppercase tracking-[0.24em] text-[#C8CDD6]/70">
            Hecho por Angel Florez
          </p>
        </div>
      </div>
    </footer>
  );
}
