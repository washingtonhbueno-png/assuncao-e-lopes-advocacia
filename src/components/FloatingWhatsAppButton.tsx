import {useEffect, useRef} from 'react';
import {useLocation} from 'react-router-dom';
import {Clock, X} from 'lucide-react';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {ContactInterestOption, siteConfig} from '../config/siteConfig';
import {useContactModal} from '../context/ContactModalContext';
import {WhatsAppIcon} from './WhatsAppIcon';
import {WhatsAppPreForm} from './WhatsAppPreForm';

/**
 * Componente global de atendimento flutuante via WhatsApp.
 * - Desktop: botão horizontal arredondado verde WhatsApp (#128C7E) com texto "Atendimento"
 *   + painel ancorado no canto inferior direito (368px).
 * - Mobile: botão circular compacto (56px) respeitando áreas seguras
 *   + bottom sheet / modal responsivo com rolagem interna para o teclado virtual.
 * - Utiliza o mesmo WhatsAppPreForm centralizado dos demais CTAs.
 */
export function FloatingWhatsAppButton() {
  const {
    isModalOpen,
    isFloatingOpen,
    mobileNavOpen,
    initialArea,
    openFloatingPanel,
    closeContact,
  } = useContactModal();
  const location = useLocation();
  const prefersReducedMotion = useReducedMotion();

  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);

  const activePracticeArea = siteConfig.practiceAreas.find(
    (area) => area.path === location.pathname
  );

  // Foco automático ao abrir e retorno do foco ao botão flutuante ao fechar
  useEffect(() => {
    if (isFloatingOpen) {
      const timer = window.setTimeout(() => {
        nameInputRef.current?.focus();
      }, 80);
      return () => window.clearTimeout(timer);
    }
  }, [isFloatingOpen]);

  // Trava rolagem no mobile quando o bottom sheet estiver aberto
  useEffect(() => {
    if (!isFloatingOpen) return;
    const isMobileViewport = window.innerWidth < 640;
    if (isMobileViewport) {
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = '';
      };
    }
  }, [isFloatingOpen]);

  // Fechamento via Escape + focus trap dentro do painel
  useEffect(() => {
    if (!isFloatingOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeContact();
        window.setTimeout(() => triggerRef.current?.focus(), 40);
        return;
      }

      if (event.key === 'Tab' && panelRef.current) {
        const focusable = panelRef.current.querySelectorAll<HTMLElement>(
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
  }, [isFloatingOpen, closeContact]);

  const handleClose = () => {
    closeContact();
    window.setTimeout(() => triggerRef.current?.focus(), 40);
  };

  const handleToggle = () => {
    if (isFloatingOpen) {
      handleClose();
    } else {
      openFloatingPanel(activePracticeArea?.title as ContactInterestOption | undefined);
    }
  };

  // Oculta botão flutuante enquanto o menu mobile ou o modal centralizado estiver aberto
  if (isModalOpen || mobileNavOpen) {
    return null;
  }

  return (
    <>
      {/* Painel Flutuante Ancorado (Desktop) / Bottom Sheet Responsivo (Mobile) */}
      <AnimatePresence>
        {isFloatingOpen && (
          <>
            {/* Backdrop sutil no mobile para fechar tocando fora */}
            <motion.div
              initial={prefersReducedMotion ? false : {opacity: 0}}
              animate={{opacity: 1}}
              exit={prefersReducedMotion ? undefined : {opacity: 0}}
              transition={{duration: 0.2}}
              onClick={handleClose}
              className="fixed inset-0 z-40 bg-[#0B1929]/55 sm:bg-transparent sm:pointer-events-none"
              aria-hidden="true"
            />

            <motion.div
              ref={panelRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="floating-whatsapp-title"
              aria-describedby="floating-whatsapp-desc"
              initial={prefersReducedMotion ? false : {opacity: 0, y: 16, scale: 0.98}}
              animate={{opacity: 1, y: 0, scale: 1}}
              exit={prefersReducedMotion ? undefined : {opacity: 0, y: 12, scale: 0.98}}
              transition={{duration: 0.24, ease: [0.16, 1, 0.3, 1]}}
              className="fixed z-50 inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] sm:inset-x-auto sm:right-6 sm:bottom-[92px] sm:w-[372px] max-h-[86dvh] sm:max-h-[calc(100dvh-120px)] flex flex-col overflow-hidden rounded-xl bg-[#FFFFFF] border border-[#0B1929]/15 shadow-[0_20px_50px_rgba(11,25,41,0.24)]"
            >
              {/* Cabeçalho Azul-Marinho */}
              <div className="flex items-center justify-between gap-3 bg-[#0B1929] px-5 py-4 border-b-2 border-[#C5A572] shrink-0">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#128C7E] text-[#FFFFFF]">
                    <WhatsAppIcon className="w-5 h-5" />
                  </span>
                  <div className="min-w-0">
                    <h2
                      id="floating-whatsapp-title"
                      className="font-sans text-[16px] font-semibold leading-tight text-[#FFFFFF]"
                    >
                      {siteConfig.contactForm.floatingHeaderTitle}
                    </h2>
                    <p className="mt-0.5 text-[13px] text-[#E8D7B8] truncate">
                      {siteConfig.contactForm.floatingHeaderSubtitle}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleClose}
                  aria-label="Fechar painel de atendimento"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[#FFFFFF]/18 text-[#D5DCE4] transition-colors hover:border-[#C5A572] hover:text-[#FFFFFF]"
                >
                  <X className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
                </button>
              </div>

              {/* Conteúdo com rolagem interna */}
              <div className="overflow-y-auto px-5 py-5 bg-[#FFFFFF]">
                <div className="mb-4 rounded-md bg-[#F8F6F1] border border-[#0B1929]/8 px-4 py-3.5">
                  <p className="text-[15px] font-semibold text-[#0B1929]">
                    {siteConfig.contactForm.floatingGreeting}
                  </p>
                  <p
                    id="floating-whatsapp-desc"
                    className="mt-1 text-[14px] leading-relaxed text-[#475569]"
                  >
                    {siteConfig.contactForm.description}
                  </p>
                  <p className="mt-2.5 pt-2.5 border-t border-[#0B1929]/10 flex items-center gap-2 text-[13px] text-[#142C44]">
                    <Clock
                      className="w-3.5 h-3.5 text-[#C5A572] shrink-0"
                      strokeWidth={1.9}
                      aria-hidden="true"
                    />
                    <span>{siteConfig.contactForm.hoursNote}</span>
                  </p>
                </div>

                <WhatsAppPreForm
                  initialArea={initialArea}
                  nameInputRef={nameInputRef}
                  compact
                />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Botão Flutuante Global (Fixo em todas as páginas) */}
      <button
        ref={triggerRef}
        type="button"
        onClick={handleToggle}
        aria-expanded={isFloatingOpen}
        aria-haspopup="dialog"
        aria-label={
          isFloatingOpen
            ? 'Fechar painel de atendimento pelo WhatsApp'
            : 'Abrir atendimento pelo WhatsApp'
        }
        className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-4 sm:bottom-6 sm:right-6 z-40 inline-flex h-[56px] w-[56px] sm:h-[52px] sm:w-auto sm:px-5 items-center justify-center gap-2.5 rounded-full bg-[#128C7E] text-[#FFFFFF] shadow-[0_8px_24px_rgba(11,25,41,0.22)] transition-colors duration-200 hover:bg-[#0E7569] active:scale-[0.98]"
      >
        {isFloatingOpen ? (
          <>
            <X className="w-5 h-5 shrink-0" strokeWidth={2.2} aria-hidden="true" />
            <span className="hidden sm:inline text-[15px] font-semibold whitespace-nowrap">
              Fechar
            </span>
          </>
        ) : (
          <>
            <WhatsAppIcon className="w-6 h-6 sm:w-5 sm:h-5 shrink-0" />
            <span className="hidden sm:inline text-[15px] font-semibold tracking-[0.01em] whitespace-nowrap">
              Atendimento
            </span>
          </>
        )}
      </button>
    </>
  );
}
