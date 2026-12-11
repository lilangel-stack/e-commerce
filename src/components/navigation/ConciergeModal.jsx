import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShieldCheck, MapPin, CheckCircle2 } from 'lucide-react';
import { useUIStore } from '../../store/useUIStore';
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll';
import { LuxuryButton } from '../ui/LuxuryButton';

const SALONS = [
  'Boutique Ginebra',
  'París Place Vendôme',
  'Nueva York Quinta Av.',
  'Tokio Ginza',
];

export function ConciergeModal() {
  const isOpen = useUIStore((state) => state.isConciergeOpen);
  const closeConcierge = useUIStore((state) => state.closeConcierge);
  const [selectedSalon, setSelectedSalon] = useState(SALONS[0]);
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useLockBodyScroll(isOpen);

  useEffect(() => {
    if (!isOpen) {
      setTimeout(() => {
        setSubmitted(false);
        setEmail('');
      }, 300);
    }
  }, [isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#08090B]/85 backdrop-blur-xl px-4"
          onClick={closeConcierge}
          role="dialog"
          aria-modal="true"
          aria-label="Salón Privado de Coleccionistas"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg rounded-2xl bg-[#111317] border border-[#C8CDD6]/20 p-8 sm:p-10 shadow-2xl"
          >
            <button
              type="button"
              onClick={closeConcierge}
              aria-label="Cerrar modal del salón"
              className="absolute top-6 right-6 p-1.5 text-[#92949A] hover:text-[#F5F3EF] transition-colors"
            >
              <X className="h-5 w-5" strokeWidth={1.5} />
            </button>

            <div className="flex items-center gap-2.5 text-[#C8CDD6] mb-3">
              <ShieldCheck className="h-4 w-4" strokeWidth={1.5} />
              <span className="font-mono text-[10px] uppercase tracking-[0.28em]">
                Cliente Privado de la Maison
              </span>
            </div>

            <h3 className="font-display text-3xl sm:text-4xl font-light text-[#F5F3EF]">
              Concierge de Coleccionistas
            </h3>

            {submitted ? (
              <div className="mt-8 py-6 border-t border-[#F5F3EF]/10 text-center">
                <CheckCircle2 className="mx-auto h-10 w-10 text-[#C8CDD6] mb-4" strokeWidth={1.3} />
                <p className="font-display text-2xl text-[#F5F3EF]">
                  Invitación Solicitada
                </p>
                <p className="mt-2 text-sm text-[#92949A] leading-relaxed">
                  Nuestro asesor horológico en{' '}
                  <span className="text-[#F5F3EF]">{selectedSalon}</span> responderá en privado a{' '}
                  <span className="text-[#C8CDD6]">{email}</span> en menos de 4 horas.
                </p>
                <div className="mt-8">
                  <LuxuryButton
                    variant="outline"
                    size="sm"
                    onClick={closeConcierge}
                    className="rounded-full"
                  >
                    Volver a la Maison
                  </LuxuryButton>
                </div>
              </div>
            ) : (
              <>
                <p className="mt-3 text-sm text-[#92949A] leading-relaxed">
                  Solicita una presentación privada, registra la garantía de tu reloj Maison Valencourt o consulta disponibilidad de ediciones por asignación.
                </p>

                <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-[0.22em] text-[#92949A] mb-2.5">
                      Salón de Preferencia
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {SALONS.map((salon) => (
                        <button
                          key={salon}
                          type="button"
                          onClick={() => setSelectedSalon(salon)}
                          className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-left text-xs border transition-all ${
                            selectedSalon === salon
                              ? 'border-[#C8CDD6] bg-[#C8CDD6]/10 text-[#F5F3EF]'
                              : 'border-[#F5F3EF]/10 bg-[#15171B] text-[#92949A] hover:border-[#F5F3EF]/25'
                          }`}
                        >
                          <MapPin className="h-3.5 w-3.5 text-[#C8CDD6] shrink-0" strokeWidth={1.5} />
                          <span className="truncate">{salon}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="concierge-email"
                      className="block font-mono text-[10px] uppercase tracking-[0.22em] text-[#92949A] mb-2"
                    >
                      Correo Electrónico Privado
                    </label>
                    <input
                      id="concierge-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="coleccionista@dominio.com"
                      className="w-full rounded-xl bg-[#15171B] border border-[#F5F3EF]/12 px-4 py-3 text-sm text-[#F5F3EF] placeholder:text-[#92949A]/50 focus:border-[#C8CDD6] focus:outline-none transition-colors"
                    />
                  </div>

                  <LuxuryButton type="submit" variant="primary" className="w-full rounded-full">
                    Solicitar Acceso Privado
                  </LuxuryButton>
                </form>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
