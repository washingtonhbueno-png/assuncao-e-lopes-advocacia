import {ArrowRight, ClipboardList, Compass, MessageSquare} from 'lucide-react';
import {ContactInterestOption, ProcessStepItem, siteConfig} from '../config/siteConfig';
import {useContactModal} from '../context/ContactModalContext';
import {ChampagneRule, Reveal} from './Reveal';
import {WhatsAppIcon} from './WhatsAppIcon';

interface ServiceProcessStepsProps {
  preselectedArea?: ContactInterestOption;
  surface?: 'offwhite' | 'white';
  compact?: boolean;
}

function StepIcon({icon}: {icon: ProcessStepItem['icon']}) {
  switch (icon) {
    case 'contato':
      return <MessageSquare className="w-[22px] h-[22px]" strokeWidth={1.7} aria-hidden="true" />;
    case 'necessidade':
      return <ClipboardList className="w-[22px] h-[22px]" strokeWidth={1.7} aria-hidden="true" />;
    case 'passos':
      return <Compass className="w-[22px] h-[22px]" strokeWidth={1.7} aria-hidden="true" />;
  }
}

export function ServiceProcessSteps({
  preselectedArea,
  surface = 'offwhite',
  compact = false,
}: ServiceProcessStepsProps) {
  const {openContactModal} = useContactModal();
  const bgClass = surface === 'white' ? 'bg-[#FFFFFF]' : 'bg-[#F8F6F1]';
  const cardBgClass = surface === 'white' ? 'bg-[#F8F6F1]' : 'bg-[#FFFFFF]';

  return (
    <section className={`${bgClass} border-b border-[#0B1929]/10`}>
      <div
        className={`mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10 ${
          compact ? 'py-14 sm:py-18 lg:py-20' : 'py-16 sm:py-20 lg:py-24'
        }`}
      >
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal className="max-w-2xl">
            <p className="text-[13px] font-semibold tracking-[0.18em] uppercase text-[#142C44]">
              {siteConfig.serviceProcess.eyebrow}
            </p>
            <h2 className="mt-3 font-serif text-[clamp(2rem,3.2vw,2.9rem)] leading-[1.12] font-semibold text-[#0B1929]">
              {siteConfig.serviceProcess.title}
            </h2>
            <ChampagneRule className="mt-5 w-16" />
            <p className="mt-4 text-[16.5px] sm:text-[17.5px] leading-[1.72] text-[#475569]">
              {siteConfig.serviceProcess.description}
            </p>
          </Reveal>

          <Reveal delay={0.08} className="shrink-0">
            <button
              type="button"
              onClick={() => openContactModal(preselectedArea)}
              className="group inline-flex min-h-[50px] w-full sm:w-auto items-center justify-center gap-2.5 bg-[#0B1929] px-7 py-3.5 text-[15px] font-semibold text-[#FFFFFF] whitespace-nowrap transition-colors duration-200 hover:bg-[#142C44] active:bg-[#0B1929] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A572] focus-visible:ring-offset-2"
            >
              <WhatsAppIcon className="w-[18px] h-[18px] text-[#C5A572]" />
              <span>{siteConfig.serviceProcess.ctaLabel}</span>
              <ArrowRight
                className="w-4 h-4 text-[#C5A572] transition-transform duration-200 group-hover:translate-x-1"
                strokeWidth={2}
                aria-hidden="true"
              />
            </button>
          </Reveal>
        </div>

        {/* 3 Etapas — Horizontal no Desktop com linha conectora champagne / Vertical no Mobile */}
        <div className="relative mt-12 sm:mt-14">
          <div
            className="hidden lg:block absolute top-[44px] left-[16%] right-[16%] h-px bg-[#C5A572]/45"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8">
            {siteConfig.serviceProcess.steps.map((step, index) => (
              <Reveal key={step.number} delay={index * 0.08} className="relative">
                <article
                  className={`flex h-full flex-col justify-between ${cardBgClass} border border-[#0B1929]/12 p-7 sm:p-8 transition-colors duration-200 hover:border-[#C5A572]`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="inline-flex h-12 w-12 items-center justify-center bg-[#0B1929] text-[#C5A572] border border-[#C5A572]/45">
                        <StepIcon icon={step.icon} />
                      </span>
                      <span className="font-serif text-[34px] leading-none font-semibold text-[#C5A572] tabular-nums">
                        {step.number}
                      </span>
                    </div>

                    <div className="mt-6 h-px w-full bg-[#0B1929]/10" />

                    <h3 className="mt-6 font-serif text-[24px] sm:text-[26px] leading-snug font-semibold text-[#0B1929]">
                      {step.title}
                    </h3>

                    <p className="mt-3 text-[16px] leading-[1.72] text-[#475569]">
                      {step.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
