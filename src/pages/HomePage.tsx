import {Link} from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Clock,
  Instagram,
  Lock,
  MapPin,
  Phone,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import {TrustPillarItem, siteConfig} from '../config/siteConfig';
import {useContactModal} from '../context/ContactModalContext';
import {trackGenericEvent} from '../utils/analytics';
import {SeoHead} from '../components/SeoHead';
import {ChampagneRule, Reveal} from '../components/Reveal';
import {PracticeAreaIcon, PrincipleIcon} from '../components/PracticeAreaIcon';
import {ServiceProcessSteps} from '../components/ServiceProcessSteps';
import {FaqAccordion} from '../components/FaqAccordion';
import {OfficeLocationMap} from '../components/OfficeLocationMap';
import {WhatsAppIcon} from '../components/WhatsAppIcon';

function TrustIcon({icon}: {icon: TrustPillarItem['icon']}) {
  switch (icon) {
    case 'etica':
      return <BookOpen className="w-5 h-5" strokeWidth={1.7} aria-hidden="true" />;
    case 'sigilo':
      return <Lock className="w-5 h-5" strokeWidth={1.7} aria-hidden="true" />;
    case 'atencao':
      return <UserCheck className="w-5 h-5" strokeWidth={1.7} aria-hidden="true" />;
    case 'responsabilidade':
      return <ShieldCheck className="w-5 h-5" strokeWidth={1.7} aria-hidden="true" />;
  }
}

export function HomePage() {
  const {openContactModal} = useContactModal();

  const scrollToAreas = () => {
    const target = document.getElementById('areas-de-atuacao');
    if (target) {
      target.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  return (
    <>
      <SeoHead
        title={siteConfig.seo.defaultTitle}
        description={siteConfig.seo.defaultDescription}
        path="/"
      />

      {/* 02. HERO SECTION DE ALTO IMPACTO — AZUL-MARINHO PROFUNDO */}
      <section className="relative bg-[#0B1929] text-[#FFFFFF] overflow-hidden">
        <div
          className="pointer-events-none absolute inset-y-0 right-0 hidden lg:block w-[42%] bg-[#142C44]/45 border-l border-[#C5A572]/15"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10 py-9 sm:py-14 lg:py-16 xl:py-20">
          <div className="grid grid-cols-1 gap-9 sm:gap-10 lg:grid-cols-12 lg:gap-10 xl:gap-14 items-center">
            {/* Coluna Esquerda: Autoridade, Proposta e CTAs */}
            <div className="lg:col-span-7 flex flex-col items-start">
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-8 bg-[#C5A572]" aria-hidden="true" />
                <p className="text-[12.5px] sm:text-[13px] font-semibold tracking-[0.2em] uppercase text-[#E8D7B8]">
                  {siteConfig.hero.eyebrow}
                </p>
              </div>

              <h1 className="mt-5 font-serif text-[clamp(2.35rem,4.45vw,4.35rem)] leading-[1.08] font-semibold tracking-[-0.015em] text-[#FFFFFF] max-w-[16ch]">
                {siteConfig.hero.headlineLead}{' '}
                <span className="text-[#C5A572]">
                  {siteConfig.hero.headlineHighlight}
                </span>
              </h1>

              <p className="mt-5 sm:mt-6 text-[16.5px] sm:text-[18px] leading-[1.72] text-[#E2E8F0] max-w-[54ch]">
                {siteConfig.hero.subtitle}
              </p>

              {/* CTAs Estratégicos */}
              <div className="mt-8 sm:mt-9 flex flex-col sm:flex-row w-full sm:w-auto gap-3.5">
                <button
                  type="button"
                  onClick={() => openContactModal()}
                  className="group inline-flex min-h-[52px] items-center justify-center gap-2.5 bg-[#C5A572] px-7 py-3.5 text-[15.5px] font-semibold tracking-[0.01em] text-[#0B1929] whitespace-nowrap transition-colors duration-200 hover:bg-[#E8D7B8] active:bg-[#C5A572] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8D7B8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1929]"
                >
                  <WhatsAppIcon className="w-[18px] h-[18px] shrink-0" />
                  <span>{siteConfig.hero.primaryCta}</span>
                  <ArrowRight
                    className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                </button>

                <button
                  type="button"
                  onClick={scrollToAreas}
                  className="inline-flex min-h-[52px] items-center justify-center border border-[#E8D7B8]/65 bg-transparent px-6 py-3.5 text-[15px] font-semibold text-[#FFFFFF] whitespace-nowrap transition-colors duration-200 hover:border-[#C5A572] hover:bg-[#FFFFFF]/8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A572] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1929]"
                >
                  {siteConfig.hero.secondaryCta}
                </button>
              </div>

              {/* Identificação geográfica discreta */}
              <div className="mt-8 sm:mt-10 pt-5 border-t border-[#FFFFFF]/16 w-full max-w-[440px] flex items-center gap-2.5 text-[14.5px] text-[#E2E8F0]">
                <MapPin
                  className="w-4 h-4 text-[#C5A572] shrink-0"
                  strokeWidth={1.85}
                  aria-hidden="true"
                />
                <span>{siteConfig.hero.locationLabel}</span>
              </div>
            </div>

            {/* Coluna Direita: Fotografia Protagonista com Moldura Geométrica Champagne */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-[360px] sm:max-w-[420px] lg:max-w-none lg:pl-4">
                <div
                  className="pointer-events-none absolute -top-3 -right-3 h-24 w-24 border-t-2 border-r-2 border-[#C5A572]/70 hidden sm:block"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute -bottom-3 left-1 h-24 w-24 border-b-2 border-l-2 border-[#C5A572]/55 hidden sm:block"
                  aria-hidden="true"
                />

                <figure className="relative border border-[#C5A572]/35 bg-[#142C44] overflow-hidden">
                  <img
                    src={siteConfig.assets.heroPartners.src}
                    alt={siteConfig.assets.heroPartners.alt}
                    width={siteConfig.assets.heroPartners.width}
                    height={siteConfig.assets.heroPartners.height}
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full aspect-[3/4] object-cover object-top block"
                  />
                </figure>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 03. FAIXA INSTITUCIONAL DE CONFIANÇA — AZUL INSTITUCIONAL */}
      <section
        aria-label="Pilares de confiança institucional"
        className="bg-[#142C44] border-y border-[#C5A572]/35 text-[#FFFFFF]"
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10 py-6 sm:py-7">
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            {siteConfig.trustRibbon.map((pillar) => (
              <li
                key={pillar.id}
                className="flex items-center gap-3.5 lg:justify-center first:lg:justify-start last:lg:justify-end"
              >
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[#C5A572]/45 bg-[#0B1929]/55 text-[#C5A572]">
                  <TrustIcon icon={pillar.icon} />
                </span>
                <span className="text-[15px] font-medium tracking-[0.01em] text-[#FFFFFF]">
                  {pillar.label}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 04. COMO PODEMOS AJUDAR — ÁREAS DE ATUAÇÃO (CARDS INTEIRAMENTE CLICÁVEIS) */}
      <section
        id="areas-de-atuacao"
        className="scroll-mt-32 bg-[#F8F6F1] border-b border-[#0B1929]/10"
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10 py-16 sm:py-20 lg:py-24">
          <Reveal className="max-w-2xl">
            <p className="text-[13px] font-semibold tracking-[0.18em] uppercase text-[#142C44]">
              ÁREAS DE ATUAÇÃO
            </p>
            <h2 className="mt-3 font-serif text-[clamp(2.1rem,3.3vw,3rem)] leading-[1.12] font-semibold text-[#0B1929]">
              Como podemos ajudar você?
            </h2>
            <ChampagneRule className="mt-5 w-16" />
            <p className="mt-5 text-[16.5px] sm:text-[17.5px] leading-[1.72] text-[#475569]">
              Conheça nossas áreas de atuação e encontre informações relacionadas à sua necessidade jurídica.
            </p>
          </Reveal>

          {/* Grade 2x2 Premium — Superfície inteira do card clicável com único <Link> semântico */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-7">
            {siteConfig.practiceAreas.map((area, index) => (
              <Reveal key={area.id} delay={index * 0.06} className="h-full">
                <Link
                  to={area.path}
                  className="group relative flex h-full flex-col justify-between bg-[#0B1929] border border-[#0B1929] border-t-2 border-t-[#C5A572] p-7 sm:p-9 lg:p-10 text-[#FFFFFF] transition-all duration-200 hover:bg-[#142C44] hover:border-[#C5A572] hover:shadow-[0_14px_34px_rgba(11,25,41,0.16)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A572] focus-visible:ring-offset-2"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="inline-flex h-[52px] w-[52px] items-center justify-center border border-[#C5A572]/45 bg-[#142C44] text-[#C5A572] transition-colors duration-200 group-hover:bg-[#0B1929] group-hover:border-[#C5A572]">
                        <PracticeAreaIcon icon={area.icon} className="w-6 h-6" />
                      </span>
                      <span className="font-serif text-[30px] leading-none font-semibold text-[#C5A572]/90 tabular-nums">
                        0{index + 1}
                      </span>
                    </div>

                    <h3 className="mt-7 font-serif text-[clamp(1.6rem,2.1vw,1.95rem)] leading-[1.18] font-semibold text-[#FFFFFF] transition-colors duration-200 group-hover:text-[#E8D7B8]">
                      {area.title}
                    </h3>

                    <p className="mt-3.5 text-[16px] leading-[1.72] text-[#E2E8F0] max-w-[44ch]">
                      {area.shortDescription}
                    </p>

                    {area.cardHighlight && (
                      <p className="mt-3.5 text-[14.5px] font-medium leading-relaxed text-[#E8D7B8] border-l-2 border-[#C5A572] pl-3">
                        {area.cardHighlight}
                      </p>
                    )}
                  </div>

                  <div className="mt-8 pt-6 border-t border-[#C5A572]/28">
                    <span className="inline-flex items-center gap-2.5 text-[15px] font-semibold text-[#E8D7B8] transition-colors duration-200 group-hover:text-[#FFFFFF]">
                      <span>Conheça nossa atuação</span>
                      <ArrowRight
                        className="w-4 h-4 text-[#C5A572] transition-transform duration-200 group-hover:translate-x-1.5"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          {/* Chamada discreta de direcionamento abaixo da grade */}
          <Reveal delay={0.12} className="mt-8">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between bg-[#FFFFFF] border border-[#C5A572]/50 px-6 py-6 sm:px-9 sm:py-7">
              <div>
                <p className="font-serif text-[23px] sm:text-[26px] leading-snug font-semibold text-[#0B1929]">
                  Não sabe qual área jurídica corresponde à sua necessidade?
                </p>
                <p className="mt-1.5 text-[15.5px] leading-relaxed text-[#475569]">
                  Inicie o contato e direcionaremos sua solicitação adequadamente.
                </p>
              </div>
              <button
                type="button"
                onClick={() => openContactModal('Não sei identificar / Outros assuntos')}
                className="group inline-flex min-h-[48px] items-center justify-center gap-2 bg-[#0B1929] px-6 py-3.5 text-[15px] font-semibold text-[#FFFFFF] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#142C44] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A572] focus-visible:ring-offset-2"
              >
                <span>Consulte nosso atendimento</span>
                <ArrowRight
                  className="w-4 h-4 text-[#C5A572] transition-transform duration-200 group-hover:translate-x-1"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 05. SOBRE O ESCRITÓRIO — COMPOSIÇÃO EDITORIAL ASSIMÉTRICA */}
      <section
        id="sobre"
        className="scroll-mt-32 bg-[#FFFFFF] border-b border-[#0B1929]/10"
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10 py-16 sm:py-20 lg:py-26">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14 xl:gap-20 items-center">
            {/* Fotografia Institucional com Moldura Geométrica Champagne */}
            <Reveal className="lg:col-span-5 order-2 lg:order-1">
              <div className="relative mx-auto max-w-[440px] lg:max-w-none lg:pr-4">
                <div
                  className="pointer-events-none absolute -top-3.5 -left-3.5 h-28 w-28 border-t-2 border-l-2 border-[#C5A572] hidden sm:block"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute -bottom-3.5 right-0.5 h-28 w-28 border-b-2 border-r-2 border-[#0B1929]/25 hidden sm:block"
                  aria-hidden="true"
                />

                <figure className="relative bg-[#142C44] border border-[#0B1929]/12 overflow-hidden">
                  <img
                    src={siteConfig.assets.aboutPartners.src}
                    alt={siteConfig.assets.aboutPartners.alt}
                    width={1202}
                    height={1600}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full aspect-[3/4] object-cover object-top block"
                  />
                </figure>
              </div>
            </Reveal>

            {/* Conteúdo Editorial */}
            <Reveal delay={0.08} className="lg:col-span-7 order-1 lg:order-2">
              <p className="text-[13px] font-semibold tracking-[0.18em] uppercase text-[#142C44]">
                {siteConfig.about.eyebrow}
              </p>

              <h2 className="mt-3 font-serif text-[clamp(2.1rem,3.3vw,3rem)] leading-[1.12] font-semibold text-[#0B1929] max-w-[18ch]">
                {siteConfig.about.title}
              </h2>

              <ChampagneRule className="mt-6 w-16" />

              <div className="mt-7 space-y-5 text-[16.5px] sm:text-[17.5px] leading-[1.78] text-[#1E293B] max-w-[58ch]">
                <p>
                  A <strong className="font-semibold text-[#0B1929]">Assunção e Lopes Advocacia</strong> atua na assessoria e consultoria jurídica para pessoas e empresas, considerando as particularidades de cada demanda.
                </p>
                <p>
                  Nossa atuação é orientada pela{' '}
                  <strong className="font-semibold text-[#0B1929]">ética profissional</strong>, pelo sigilo, pela{' '}
                  <strong className="font-semibold text-[#0B1929]">transparência</strong> e pelo compromisso com uma comunicação clara e responsável.
                </p>
                <p>
                  Buscamos compreender cada contexto com{' '}
                  <strong className="font-semibold text-[#0B1929]">atenção individualizada</strong> para oferecer orientação jurídica fundamentada e alinhada às necessidades apresentadas.
                </p>
              </div>

              {/* Destaques Editoriais das 3 Expressões-Chave */}
              <div className="mt-9 pt-7 border-t border-[#0B1929]/12 grid grid-cols-1 sm:grid-cols-3 gap-5">
                {siteConfig.about.highlights.map((highlight, index) => (
                  <div key={highlight} className="flex flex-col">
                    <span className="text-[13px] font-semibold tracking-[0.16em] text-[#C5A572] tabular-nums">
                      0{index + 1}
                    </span>
                    <span className="mt-1.5 font-serif text-[21px] font-semibold text-[#0B1929]">
                      {highlight}
                    </span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 06. COMO FUNCIONA O ATENDIMENTO (3 ETAPAS) */}
      <ServiceProcessSteps surface="offwhite" />

      {/* 07. PRINCÍPIOS PROFISSIONAIS */}
      <section className="bg-[#FFFFFF] border-b border-[#0B1929]/10">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10 py-16 sm:py-20 lg:py-24">
          <Reveal className="max-w-2xl">
            <p className="text-[13px] font-semibold tracking-[0.18em] uppercase text-[#142C44]">
              NOSSOS PRINCÍPIOS
            </p>
            <h2 className="mt-3 font-serif text-[clamp(2.1rem,3.2vw,2.95rem)] leading-[1.12] font-semibold text-[#0B1929]">
              Responsabilidade em cada atuação.
            </h2>
            <ChampagneRule className="mt-5 w-16" />
          </Reveal>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:divide-[#0B1929]/12 border-t border-[#0B1929]/12 pt-10 lg:pt-0">
            {siteConfig.principles.map((principle, index) => (
              <Reveal
                key={principle.id}
                delay={index * 0.06}
                className="lg:px-8 first:lg:pl-0 last:lg:pr-0 lg:pt-10"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center bg-[#0B1929] text-[#C5A572] border border-[#C5A572]/45">
                  <PrincipleIcon icon={principle.icon} className="w-[22px] h-[22px]" />
                </div>
                <h3 className="mt-6 font-serif text-[24px] sm:text-[25px] leading-snug font-semibold text-[#0B1929]">
                  {principle.title}
                </h3>
                <p className="mt-3 text-[16px] leading-[1.72] text-[#475569]">
                  {principle.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 08. APRESENTAÇÃO DOS SÓCIOS — AZUL INSTITUCIONAL #142C44 */}
      <section
        id="socios"
        className="scroll-mt-32 bg-[#142C44] text-[#FFFFFF] border-b border-[#C5A572]/25"
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10 py-16 sm:py-20 lg:py-26">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-[13px] font-semibold tracking-[0.2em] uppercase text-[#E8D7B8]">
              OS SÓCIOS
            </p>
            <h2 className="mt-3 font-serif text-[clamp(2.1rem,3.3vw,3rem)] leading-[1.12] font-semibold text-[#FFFFFF]">
              À frente da Assunção e Lopes Advocacia.
            </h2>
            <div className="mx-auto mt-5 h-[2px] w-16 bg-[#C5A572]" aria-hidden="true" />
          </Reveal>

          <div className="mt-12 sm:mt-16 mx-auto max-w-[960px] grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14">
            {siteConfig.partners.map((partner, index) => (
              <Reveal key={partner.id} delay={index * 0.08}>
                <figure className="flex flex-col">
                  <div className="relative bg-[#0B1929] border border-[#C5A572]/40 overflow-hidden">
                    <img
                      src={partner.image}
                      alt={partner.alt}
                      width={1200}
                      height={1600}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="w-full aspect-[3/4] object-cover object-top block"
                    />
                  </div>
                  <figcaption className="mt-6 pt-5 border-t border-[#C5A572]/40 text-center sm:text-left">
                    <h3 className="font-serif text-[28px] sm:text-[32px] leading-tight font-semibold text-[#FFFFFF]">
                      {partner.name}
                    </h3>
                    <p className="mt-2 text-[15.5px] sm:text-[16px] font-medium tracking-[0.06em] text-[#E8D7B8]">
                      {partner.role}
                    </p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 09. CTA INTERMEDIÁRIO — AZUL-MARINHO PROFUNDO #0B1929 */}
      <section className="relative bg-[#0B1929] text-[#FFFFFF] border-b border-[#C5A572]/35 overflow-hidden">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10 py-14 sm:py-18 lg:py-20">
          <Reveal>
            <div className="relative border border-[#C5A572]/35 bg-[#142C44]/40 px-6 py-10 sm:px-12 sm:py-14 lg:px-16">
              <span
                className="pointer-events-none absolute top-0 left-0 h-5 w-5 border-t-2 border-l-2 border-[#C5A572]"
                aria-hidden="true"
              />
              <span
                className="pointer-events-none absolute bottom-0 right-0 h-5 w-5 border-b-2 border-r-2 border-[#C5A572]"
                aria-hidden="true"
              />

              <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
                <div className="max-w-2xl">
                  <h2 className="font-serif text-[clamp(1.95rem,3.1vw,2.8rem)] leading-[1.14] font-semibold text-[#FFFFFF]">
                    {siteConfig.intermediateCta.title}
                  </h2>
                  <p className="mt-4 text-[16.5px] sm:text-[18px] leading-[1.72] text-[#E2E8F0]">
                    {siteConfig.intermediateCta.subtitle}
                  </p>
                </div>

                <div className="flex flex-col items-start lg:items-end gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() => openContactModal()}
                    className="group inline-flex min-h-[52px] w-full sm:w-auto items-center justify-center gap-2.5 bg-[#C5A572] px-8 py-4 text-[15.5px] font-semibold text-[#0B1929] whitespace-nowrap transition-colors duration-200 hover:bg-[#E8D7B8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8D7B8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1929]"
                  >
                    <WhatsAppIcon className="w-[18px] h-[18px] shrink-0" />
                    <span>{siteConfig.intermediateCta.ctaLabel}</span>
                    <ArrowRight
                      className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                  </button>
                  <p className="text-[14px] text-[#E8D7B8]">
                    {siteConfig.intermediateCta.hoursLabel}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 10. DÚVIDAS FREQUENTES — OFF-WHITE #F8F6F1 (COLUNA ESQUERDA AMPLIADA PARA EVITAR QUEBRAS FORÇADAS) */}
      <section
        id="informacoes"
        className="scroll-mt-32 bg-[#F8F6F1] border-b border-[#0B1929]/10"
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10 py-16 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-16 items-start">
            <Reveal className="lg:col-span-5 lg:pr-4">
              <p className="text-[13px] font-semibold tracking-[0.18em] uppercase text-[#142C44]">
                DÚVIDAS FREQUENTES
              </p>
              <h2 className="mt-3 font-serif text-[clamp(2rem,3.1vw,2.85rem)] leading-[1.12] font-semibold text-[#0B1929]">
                Informações sobre atendimento.
              </h2>
              <ChampagneRule className="mt-5 w-16" />
              <p className="mt-5 text-[16.5px] leading-[1.74] text-[#475569] max-w-[42ch]">
                Esclarecimentos objetivos sobre canais de contato, áreas de atuação, horário e localização do escritório.
              </p>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-7">
              <FaqAccordion items={siteConfig.faq} />
            </Reveal>
          </div>
        </div>
      </section>

      {/* 11. CONTATO E LOCALIZAÇÃO + MAPA POR SATÉLITE */}
      <section id="contato" className="scroll-mt-32 bg-[#FFFFFF]">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10 py-16 sm:py-20 lg:py-26">
          <Reveal className="max-w-2xl">
            <p className="text-[13px] font-semibold tracking-[0.18em] uppercase text-[#142C44]">
              CONTATO E LOCALIZAÇÃO
            </p>
            <h2 className="mt-3 font-serif text-[clamp(2.1rem,3.3vw,3rem)] leading-[1.12] font-semibold text-[#0B1929]">
              Fale com nosso escritório.
            </h2>
            <ChampagneRule className="mt-5 w-16" />
            <p className="mt-5 text-[16.5px] sm:text-[17.5px] leading-[1.72] text-[#475569]">
              Conheça nossos canais de atendimento e consulte nossa localização.
            </p>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-10 items-start">
            {/* Coluna Esquerda: Painel WhatsApp Azul-Marinho + Canais Oficiais */}
            <Reveal className="lg:col-span-5 flex flex-col">
              <div className="bg-[#0B1929] border border-[#0B1929] border-t-2 border-t-[#C5A572] p-7 sm:p-8 text-[#FFFFFF]">
                <p className="text-[13px] font-semibold tracking-[0.16em] uppercase text-[#C5A572]">
                  WhatsApp principal
                </p>
                <p className="mt-2 font-serif text-[32px] sm:text-[36px] font-semibold text-[#FFFFFF] tabular-nums">
                  {siteConfig.contact.whatsappDisplay}
                </p>
                <p className="mt-2.5 text-[15.5px] leading-relaxed text-[#E2E8F0]">
                  Preencha rapidamente seu nome, perfil e área jurídica de interesse para iniciar o atendimento pelo WhatsApp.
                </p>
                <button
                  type="button"
                  onClick={() => openContactModal()}
                  className="group mt-6 w-full min-h-[52px] inline-flex items-center justify-center gap-2.5 bg-[#C5A572] px-6 py-4 text-[15px] font-semibold text-[#0B1929] transition-colors duration-200 hover:bg-[#E8D7B8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8D7B8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1929]"
                >
                  <WhatsAppIcon className="w-[18px] h-[18px] shrink-0" />
                  <span>Iniciar atendimento pelo WhatsApp</span>
                  <ArrowRight
                    className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                </button>
              </div>

              <dl className="mt-6 divide-y divide-[#0B1929]/12 border border-[#0B1929]/12 bg-[#F8F6F1] px-6">
                <div className="py-5 flex items-start gap-4">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center bg-[#FFFFFF] border border-[#C5A572]/45 text-[#0B1929]">
                    <Phone className="w-[18px] h-[18px] text-[#C5A572]" strokeWidth={1.85} aria-hidden="true" />
                  </span>
                  <div>
                    <dt className="text-[13px] font-semibold tracking-[0.14em] uppercase text-[#142C44]">
                      Telefones secundários
                    </dt>
                    <dd className="mt-1.5 flex flex-wrap gap-x-5 gap-y-1.5 text-[16.5px] font-semibold text-[#0B1929] tabular-nums">
                      {siteConfig.contact.secondaryPhones.map((phone) => (
                        <a
                          key={phone.href}
                          href={phone.href}
                          onClick={() => trackGenericEvent('phone_click')}
                          className="transition-colors hover:text-[#142C44] underline-offset-4 hover:underline"
                        >
                          {phone.display}
                        </a>
                      ))}
                    </dd>
                  </div>
                </div>

                <div className="py-5 flex items-start gap-4">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center bg-[#FFFFFF] border border-[#C5A572]/45 text-[#0B1929]">
                    <MapPin className="w-[18px] h-[18px] text-[#C5A572]" strokeWidth={1.85} aria-hidden="true" />
                  </span>
                  <div>
                    <dt className="text-[13px] font-semibold tracking-[0.14em] uppercase text-[#142C44]">
                      Endereço
                    </dt>
                    <dd className="mt-1.5 text-[16px] leading-relaxed text-[#0B1929]">
                      {siteConfig.contact.address}
                    </dd>
                  </div>
                </div>

                <div className="py-5 flex items-start gap-4">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center bg-[#FFFFFF] border border-[#C5A572]/45 text-[#0B1929]">
                    <Clock className="w-[18px] h-[18px] text-[#C5A572]" strokeWidth={1.85} aria-hidden="true" />
                  </span>
                  <div>
                    <dt className="text-[13px] font-semibold tracking-[0.14em] uppercase text-[#142C44]">
                      Horário de atendimento
                    </dt>
                    <dd className="mt-1.5 text-[16px] text-[#0B1929]">
                      {siteConfig.contact.hours}
                    </dd>
                  </div>
                </div>

                <div className="py-5 flex items-start gap-4">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center bg-[#FFFFFF] border border-[#C5A572]/45 text-[#0B1929]">
                    <Instagram className="w-[18px] h-[18px] text-[#C5A572]" strokeWidth={1.85} aria-hidden="true" />
                  </span>
                  <div>
                    <dt className="text-[13px] font-semibold tracking-[0.14em] uppercase text-[#142C44]">
                      Instagram
                    </dt>
                    <dd className="mt-1.5">
                      <a
                        href={siteConfig.contact.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[16.5px] font-semibold text-[#0B1929] transition-colors hover:text-[#142C44]"
                      >
                        <span>{siteConfig.contact.instagramHandle}</span>
                        <ArrowUpRight className="w-4 h-4 text-[#C5A572]" strokeWidth={2} aria-hidden="true" />
                      </a>
                    </dd>
                  </div>
                </div>
              </dl>
            </Reveal>

            {/* Coluna Direita: Mapa Real em Visualização por Satélite */}
            <Reveal delay={0.08} className="lg:col-span-7">
              <OfficeLocationMap />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
