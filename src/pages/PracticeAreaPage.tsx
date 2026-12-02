import {Link} from 'react-router-dom';
import {ArrowRight, ChevronRight, Clock, MapPin} from 'lucide-react';
import {PracticeAreaItem, siteConfig} from '../config/siteConfig';
import {useContactModal} from '../context/ContactModalContext';
import {SeoHead} from '../components/SeoHead';
import {ChampagneRule, Reveal} from '../components/Reveal';
import {PracticeAreaIcon} from '../components/PracticeAreaIcon';
import {ServiceProcessSteps} from '../components/ServiceProcessSteps';
import {WhatsAppIcon} from '../components/WhatsAppIcon';

interface PracticeAreaPageProps {
  area: PracticeAreaItem;
}

export function PracticeAreaPage({area}: PracticeAreaPageProps) {
  const {openContactModal} = useContactModal();
  const otherAreas = siteConfig.practiceAreas.filter((item) => item.id !== area.id);

  return (
    <>
      <SeoHead
        title={area.seo.title}
        description={area.seo.description}
        path={area.path}
      />

      {/* 02. Breadcrumb */}
      <div className="bg-[#F8F6F1] border-b border-[#0B1929]/10">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10 py-3.5">
          <nav aria-label="Navegação estrutural">
            <ol className="flex flex-wrap items-center gap-2 text-[14px] text-[#475569]">
              <li>
                <Link to="/" className="transition-colors hover:text-[#0B1929]">
                  Início
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="w-3.5 h-3.5 text-[#C5A572]" />
              </li>
              <li>
                <Link
                  to="/#areas-de-atuacao"
                  className="transition-colors hover:text-[#0B1929]"
                >
                  Áreas de atuação
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="w-3.5 h-3.5 text-[#C5A572]" />
              </li>
              <li aria-current="page" className="text-[#0B1929] font-semibold">
                {area.title}
              </li>
            </ol>
          </nav>
        </div>
      </div>

      {/* 03–06. Hero Section Específica da Área Jurídica (Landing de Destino) */}
      <section className="relative bg-[#0B1929] text-[#FFFFFF] border-b border-[#C5A572]/40 overflow-hidden">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10 py-14 sm:py-18 lg:py-22">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-end">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-3.5">
                <span className="inline-flex h-[52px] w-[52px] items-center justify-center border border-[#C5A572]/50 bg-[#142C44] text-[#C5A572]">
                  <PracticeAreaIcon icon={area.icon} className="w-6 h-6" />
                </span>
                <div>
                  <p className="text-[12.5px] font-semibold tracking-[0.18em] uppercase text-[#C5A572]">
                    Área de atuação
                  </p>
                  <p className="text-[16px] font-medium text-[#E8D7B8]">
                    {area.title}
                  </p>
                </div>
              </div>

              <h1 className="mt-6 font-serif text-[clamp(2.25rem,4.1vw,3.85rem)] leading-[1.08] font-semibold text-[#FFFFFF] max-w-[18ch]">
                {area.landingHeadline}
              </h1>

              <p className="mt-5 text-[16.5px] sm:text-[18px] leading-[1.72] text-[#E2E8F0] max-w-[58ch]">
                {area.landingDescription}
              </p>

              <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4">
                <button
                  type="button"
                  onClick={() => openContactModal(area.title)}
                  className="group inline-flex min-h-[52px] items-center justify-center gap-2.5 bg-[#C5A572] px-7 py-4 text-[15.5px] font-semibold text-[#0B1929] whitespace-nowrap transition-colors duration-200 hover:bg-[#E8D7B8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8D7B8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1929]"
                >
                  <WhatsAppIcon className="w-[18px] h-[18px] shrink-0" />
                  <span>Fale com nosso escritório</span>
                  <ArrowRight
                    className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                </button>

                <span className="inline-flex items-center gap-2 text-[14.5px] text-[#E2E8F0]">
                  <MapPin className="w-4 h-4 text-[#C5A572] shrink-0" strokeWidth={1.85} aria-hidden="true" />
                  <span>{siteConfig.firm.cityState}</span>
                </span>
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="border border-[#C5A572]/35 bg-[#142C44]/70 p-6 sm:p-7">
                <p className="text-[12.5px] font-semibold tracking-[0.16em] uppercase text-[#C5A572]">
                  {siteConfig.firm.name}
                </p>
                <p className="mt-3 text-[15px] leading-[1.7] text-[#E2E8F0]">
                  {area.approachNote}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 07. Principais Temas Jurídicos Atendidos */}
      <section className="bg-[#FFFFFF] border-b border-[#0B1929]/10">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10 py-16 sm:py-20 lg:py-22">
          <Reveal className="max-w-2xl">
            <p className="text-[13px] font-semibold tracking-[0.18em] uppercase text-[#142C44]">
              ATUAÇÃO EM {area.title.toUpperCase()}
            </p>
            <h2 className="mt-3 font-serif text-[clamp(2rem,3.1vw,2.8rem)] leading-[1.12] font-semibold text-[#0B1929]">
              Principais temas jurídicos atendidos.
            </h2>
            <ChampagneRule className="mt-5 w-16" />
          </Reveal>

          <ol className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {area.topics.map((topic, index) => (
              <Reveal key={topic} delay={index * 0.04}>
                <li className="flex h-full items-start gap-4 bg-[#F8F6F1] border border-[#0B1929]/12 px-6 py-5 transition-colors duration-200 hover:border-[#C5A572]">
                  <span className="font-serif text-[23px] leading-none font-semibold text-[#C5A572] tabular-nums shrink-0 mt-0.5">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="font-serif text-[22px] sm:text-[24px] leading-snug font-semibold text-[#0B1929]">
                    {topic}
                  </span>
                </li>
              </Reveal>
            ))}
          </ol>

          {area.additionalServices && area.additionalServices.length > 0 && (
            <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
              {area.additionalServices.map((service, index) => (
                <Reveal key={service.title} delay={index * 0.05} className="h-full">
                  <article className="flex h-full items-start gap-4 bg-[#F8F6F1] border border-[#0B1929]/12 px-6 py-6 transition-colors duration-200 hover:border-[#C5A572]">
                    <span className="font-serif text-[23px] leading-none font-semibold text-[#C5A572] tabular-nums shrink-0 mt-0.5">
                      {String(area.topics.length + index + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <h3 className="font-serif text-[22px] sm:text-[24px] leading-snug font-semibold text-[#0B1929]">
                        {service.title}
                      </h3>
                      <p className="mt-2 text-[15.5px] leading-[1.7] text-[#475569]">
                        {service.description}
                      </p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          )}

          {area.specialHighlight && (
            <Reveal delay={0.08} className="mt-10 sm:mt-12">
              <div className="relative bg-[#0B1929] border border-[#C5A572]/45 border-l-4 border-l-[#C5A572] px-6 py-8 sm:px-10 sm:py-10 text-[#FFFFFF]">
                <span
                  className="pointer-events-none absolute top-0 right-0 h-5 w-5 border-t-2 border-r-2 border-[#C5A572]"
                  aria-hidden="true"
                />
                <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                  <div className="flex items-start gap-4 sm:gap-5 max-w-2xl">
                    <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center border border-[#C5A572]/55 bg-[#142C44] text-[#C5A572]">
                      <Clock className="w-6 h-6" strokeWidth={1.7} aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-serif text-[26px] sm:text-[30px] leading-[1.15] font-semibold text-[#FFFFFF]">
                        {area.specialHighlight.title}
                      </h3>
                      <p className="mt-2.5 text-[16px] sm:text-[17px] leading-[1.7] text-[#E2E8F0]">
                        {area.specialHighlight.description}
                      </p>
                    </div>
                  </div>

                  <div className="shrink-0">
                    <button
                      type="button"
                      onClick={() => openContactModal(area.title)}
                      className="group inline-flex min-h-[50px] w-full sm:w-auto items-center justify-center gap-2.5 bg-[#C5A572] px-7 py-3.5 text-[15px] font-semibold text-[#0B1929] whitespace-nowrap transition-colors duration-200 hover:bg-[#E8D7B8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8D7B8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1929]"
                    >
                      <span>{area.specialHighlight.ctaLabel}</span>
                      <ArrowRight
                        className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>
              </div>
            </Reveal>
          )}

          <p className="mt-7 text-[14.5px] leading-relaxed text-[#475569] max-w-3xl">
            Conteúdo de caráter meramente informativo. Cada demanda jurídica requer análise individualizada das circunstâncias, documentos e procedimentos aplicáveis ao caso concreto.
          </p>
        </div>
      </section>

      {/* 08. Apresentação Resumida do Escritório (para visitantes diretos de campanhas) */}
      <section className="bg-[#F8F6F1] border-b border-[#0B1929]/10">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10 py-14 sm:py-18">
          <Reveal>
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-center bg-[#FFFFFF] border border-[#0B1929]/12 border-t-2 border-t-[#C5A572] p-7 sm:p-10">
              <div className="lg:col-span-7">
                <p className="text-[13px] font-semibold tracking-[0.18em] uppercase text-[#142C44]">
                  SOBRE O ESCRITÓRIO
                </p>
                <h2 className="mt-2.5 font-serif text-[clamp(1.8rem,2.6vw,2.45rem)] leading-[1.15] font-semibold text-[#0B1929]">
                  Assunção e Lopes Advocacia
                </h2>
                <p className="mt-4 text-[16.5px] leading-[1.75] text-[#475569]">
                  {siteConfig.about.shortSummary}
                </p>
              </div>

              <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4 lg:border-l lg:border-[#0B1929]/10 lg:pl-8">
                {siteConfig.about.highlights.map((item, idx) => (
                  <div key={item} className="flex items-center gap-3">
                    <span className="text-[13px] font-semibold tracking-[0.14em] text-[#C5A572] tabular-nums">
                      0{idx + 1}
                    </span>
                    <span className="font-serif text-[20px] font-semibold text-[#0B1929]">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 09. Explicação do Processo de Atendimento */}
      <ServiceProcessSteps preselectedArea={area.title} surface="white" compact />

      {/* 10. CTA Final Específico da Área */}
      <section className="bg-[#0B1929] text-[#FFFFFF] border-b border-[#C5A572]/35">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10 py-14 sm:py-18">
          <Reveal>
            <div className="flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between border border-[#C5A572]/35 bg-[#142C44]/45 px-6 py-9 sm:px-12 sm:py-12">
              <div className="max-w-2xl">
                <p className="text-[13px] font-semibold tracking-[0.18em] uppercase text-[#C5A572]">
                  {area.title}
                </p>
                <h2 className="mt-2.5 font-serif text-[clamp(1.85rem,2.8vw,2.6rem)] leading-[1.15] font-semibold text-[#FFFFFF]">
                  Precisa de informações sobre atendimento em {area.title}?
                </h2>
                <p className="mt-3 text-[16.5px] leading-relaxed text-[#E2E8F0]">
                  Entre em contato com nosso escritório para consultar as possibilidades de atendimento relacionadas à sua demanda.
                </p>
              </div>

              <div className="flex flex-col items-start lg:items-end gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => openContactModal(area.title)}
                  className="group inline-flex min-h-[52px] w-full sm:w-auto items-center justify-center gap-2.5 bg-[#C5A572] px-7 py-4 text-[15.5px] font-semibold text-[#0B1929] whitespace-nowrap transition-colors duration-200 hover:bg-[#E8D7B8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8D7B8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1929]"
                >
                  <WhatsAppIcon className="w-[18px] h-[18px] shrink-0" />
                  <span>Iniciar atendimento pelo WhatsApp</span>
                  <ArrowRight
                    className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                </button>
                <p className="text-[14px] text-[#E8D7B8]">
                  {siteConfig.contact.hours}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 11. Outras Áreas Jurídicas */}
      <section className="bg-[#F8F6F1]">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10 py-14 sm:py-18">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-[13px] font-semibold tracking-[0.18em] uppercase text-[#142C44]">
                OUTRAS ÁREAS DE ATUAÇÃO
              </p>
              <h2 className="mt-2.5 font-serif text-[clamp(1.85rem,2.6vw,2.45rem)] leading-tight font-semibold text-[#0B1929]">
                Conheça também as demais frentes do escritório.
              </h2>
            </div>

            <Link
              to="/"
              className="text-[15px] font-semibold text-[#142C44] transition-colors hover:text-[#0B1929]"
            >
              Voltar à página inicial
            </Link>
          </div>

          <div className="mt-9 grid grid-cols-1 md:grid-cols-3 gap-5">
            {otherAreas.map((other) => (
              <Link
                key={other.id}
                to={other.path}
                className="group flex h-full flex-col justify-between bg-[#FFFFFF] border border-[#0B1929]/12 border-t-2 border-t-[#C5A572] p-7 transition-all duration-200 hover:bg-[#0B1929] hover:border-[#0B1929] hover:shadow-[0_12px_28px_rgba(11,25,41,0.12)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A572] focus-visible:ring-offset-2"
              >
                <div>
                  <span className="inline-flex h-11 w-11 items-center justify-center bg-[#0B1929] text-[#C5A572] border border-[#C5A572]/45 transition-colors group-hover:bg-[#142C44]">
                    <PracticeAreaIcon icon={other.icon} className="w-5 h-5" />
                  </span>
                  <h3 className="mt-5 font-serif text-[24px] leading-snug font-semibold text-[#0B1929] transition-colors group-hover:text-[#FFFFFF]">
                    {other.title}
                  </h3>
                  <p className="mt-2.5 text-[15.5px] leading-relaxed text-[#475569] transition-colors group-hover:text-[#E2E8F0]">
                    {other.shortDescription}
                  </p>
                </div>

                <span className="mt-6 inline-flex items-center gap-2 text-[14.5px] font-semibold text-[#0B1929] transition-colors group-hover:text-[#E8D7B8]">
                  <span>Conheça nossa atuação</span>
                  <ArrowRight
                    className="w-4 h-4 text-[#C5A572] transition-transform duration-200 group-hover:translate-x-1"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
