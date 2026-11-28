import {useState} from 'react';
import {Minus, Plus} from 'lucide-react';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {FaqItem} from '../config/siteConfig';

interface FaqAccordionProps {
  items: readonly FaqItem[];
}

export function FaqAccordion({items}: FaqAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);
  const prefersReducedMotion = useReducedMotion();

  const toggleItem = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <div className="space-y-4">
      {items.map((item) => {
        const isOpen = openId === item.id;
        const panelId = `faq-panel-${item.id}`;
        const buttonId = `faq-trigger-${item.id}`;

        return (
          <div
            key={item.id}
            className={`bg-[#FFFFFF] border transition-colors duration-200 ${
              isOpen ? 'border-[#C5A572]' : 'border-[#0B1929]/12 hover:border-[#0B1929]/28'
            }`}
          >
            <h3 className="font-sans">
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleItem(item.id)}
                className="flex w-full items-center justify-between gap-5 px-5 py-5 sm:px-7 sm:py-6 text-left transition-colors hover:bg-[#F8F6F1]/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C5A572]"
              >
                <span className="font-serif text-[21px] sm:text-[24px] leading-snug font-semibold text-[#0B1929]">
                  {item.question}
                </span>
                <span
                  className={`inline-flex h-10 w-10 shrink-0 items-center justify-center border transition-colors duration-200 ${
                    isOpen
                      ? 'bg-[#0B1929] border-[#0B1929] text-[#C5A572]'
                      : 'bg-[#F8F6F1] border-[#C5A572]/55 text-[#0B1929]'
                  }`}
                  aria-hidden="true"
                >
                  {isOpen ? (
                    <Minus className="w-4 h-4" strokeWidth={2} />
                  ) : (
                    <Plus className="w-4 h-4" strokeWidth={2} />
                  )}
                </span>
              </button>
            </h3>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={prefersReducedMotion ? false : {opacity: 0, height: 0}}
                  animate={{opacity: 1, height: 'auto'}}
                  exit={prefersReducedMotion ? undefined : {opacity: 0, height: 0}}
                  transition={{duration: 0.26, ease: [0.16, 1, 0.3, 1]}}
                  className="overflow-hidden"
                >
                  <div className="px-5 pb-6 sm:px-7 sm:pb-7 pt-1 border-t border-[#0B1929]/8">
                    <p className="mt-3 text-[16px] sm:text-[16.5px] leading-[1.75] text-[#475569] max-w-3xl">
                      {item.answer}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
