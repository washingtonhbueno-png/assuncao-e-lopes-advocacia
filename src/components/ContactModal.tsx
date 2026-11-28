import {useEffect, useRef} from 'react';
import {Clock, X} from 'lucide-react';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {siteConfig} from '../config/siteConfig';
import {useContactModal} from '../context/ContactModalContext';
import {WhatsAppIcon} from './WhatsAppIcon';
import {WhatsAppPreForm} from './WhatsAppPreForm';

export function ContactModal() {
  const {isModalOpen, initialArea, closeContact} = useContactModal();
  const prefersReducedMotion = useReducedMotion();

  const modalRef = useRef<HTMLDivElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (isModalOpen) {
      previousFocusRef.current = document.activeElement as HTMLElement | null;
      document.body.style.overflow = 'hidden';

      const timer = window.setTimeout(() => {
        nameInputRef.current?.focus();
      }, 60);

      return () => window.clearTimeout(timer);
    } else {
      document.body.style.overflow = '';
      previousFocusRef.current?.focus();
    }
  }, [isModalOpen]);

  useEffect(() => {
    if (!isModalOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeContact();
        return;
      }

      if (event.key === 'Tab' && modalRef.current) {
        const focusable = modalRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), input:not([disabled]), select:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isModalOpen, closeContact]);

  return (
    <AnimatePresence>
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-modal-title"
          aria-describedby="contact-modal-description"
        >
          {/* Backdrop */}
          <motion.div
            initial={prefersReducedMotion ? false : {opacity: 0}}
            animate={{opacity: 1}}
            exit={prefersReducedMotion ? undefined : {opacity: 0}}
            transition={{duration: 0.22}}
            onClick={closeContact}
            className="fixed inset-0 bg-[#0B1929]/75 backdrop-blur-[2px]"
            aria-hidden="true"
          />

          {/* Dialog Panel */}
          <motion.div
            ref={modalRef}
            initial={prefersReducedMotion ? false : {opacity: 0, y: 12, scale: 0.99}}
            animate={{opacity: 1, y: 0, scale: 1}}
            exit={prefersReducedMotion ? undefined : {opacity: 0, y: 8, scale: 0.99}}
            transition={{duration: 0.24, ease: [0.16, 1, 0.3, 1]}}
            className="relative z-10 w-full max-w-[520px] max-h-[90dvh] flex flex-col overflow-hidden rounded-lg bg-[#FFFFFF] border border-[#C5A572]/45 shadow-[0_24px_64px_rgba(11,25,41,0.32)]"
          >
            {/* Header Azul-Marinho */}
            <div className="flex items-start justify-between gap-4 px-6 py-5 sm:px-7 sm:py-6 bg-[#0B1929] border-b-2 border-[#C5A572] shrink-0">
              <div className="flex items-start gap-3.5">
                <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[#142C44] border border-[#C5A572]/45 text-[#C5A572]">
                  <WhatsAppIcon className="w-5 h-5" />
                </span>
                <div>
                  <p className="text-[12px] font-semibold tracking-[0.14em] uppercase text-[#C5A572]">
                    {siteConfig.contactForm.floatingHeaderTitle}
                  </p>
                  <h2
                    id="contact-modal-title"
                    className="mt-1 font-serif text-[26px] sm:text-[30px] leading-[1.15] font-semibold text-[#FFFFFF]"
                  >
                    {siteConfig.contactForm.modalTitle}
                  </h2>
                </div>
              </div>

              <button
                type="button"
                onClick={closeContact}
                aria-label="Fechar janela de atendimento"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[#FFFFFF]/18 text-[#D5DCE4] transition-colors hover:border-[#C5A572] hover:text-[#FFFFFF]"
              >
                <X className="w-5 h-5" strokeWidth={1.85} aria-hidden="true" />
              </button>
            </div>

            {/* Corpo rolável para não ser encoberto pelo teclado virtual no celular */}
            <div className="overflow-y-auto px-6 py-6 sm:px-7 sm:py-7 bg-[#FFFFFF]">
              <p
                id="contact-modal-description"
                className="text-[15px] leading-relaxed text-[#142C44]"
              >
                {siteConfig.contactForm.description}
              </p>

              <p className="mt-2 mb-5 inline-flex items-center gap-2 text-[13.5px] text-[#475569]">
                <Clock className="w-4 h-4 text-[#C5A572] shrink-0" strokeWidth={1.8} aria-hidden="true" />
                <span>{siteConfig.contactForm.hoursNote}</span>
              </p>

              <WhatsAppPreForm
                initialArea={initialArea}
                nameInputRef={nameInputRef}
              />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
