import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { InvoiceDocument } from './InvoiceDocument';

export function InvoiceModal({ isOpen, onClose, invoice }) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && invoice && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Vista previa de factura"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#08090B]/85 backdrop-blur-md"
            aria-hidden="true"
          />

          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar factura"
              className="absolute top-4 right-4 z-20 p-2 rounded-full bg-[#15171B]/90 border border-[#F5F3EF]/15 text-[#C8CDD6] hover:text-[#F5F3EF] transition-colors"
            >
              <X className="h-4 w-4" strokeWidth={1.6} />
            </button>

            <InvoiceDocument invoice={invoice} compact />
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
