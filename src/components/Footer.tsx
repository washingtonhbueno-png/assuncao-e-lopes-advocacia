import React from 'react';
import {Link, useLocation, useNavigate} from 'react-router-dom';
import {ArrowUpRight, Clock, Instagram, MapPin, Phone} from 'lucide-react';
import {siteConfig} from '../config/siteConfig';
import {useContactModal} from '../context/ContactModalContext';
import {trackGenericEvent} from '../utils/analytics';
import {FirmLogo} from './FirmLogo';
import {WhatsAppIcon} from './WhatsAppIcon';

export function Footer() {
  const {openContactModal} = useContactModal();
  const location = useLocation();
  const navigate = useNavigate();

  const handleSectionLink = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    e.preventDefault();
    if (location.pathname === '/') {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({behavior: 'smooth', block: 'start'});
      }
    } else {
      navigate(`/#${sectionId}`);
    }
  };

  return (
    <footer className="bg-[#0B1929] text-[#E2E8F0] border-t-2 border-[#C5A572]/55">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10 pt-16 pb-28 sm:pb-24 lg:pb-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* Coluna 1: Identidade + Logo Integral sem Recorte */}
          <div className="lg:col-span-4 flex flex-col items-start">
            <Link
              to="/"
              aria-label="Assunção e Lopes Advocacia — Início"
              className="inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A572] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1929]"
            >
              <FirmLogo placement="footer" />
            </Link>

            <p className="mt-5 font-serif text-[23px] font-semibold text-[#FFFFFF]">
              {siteConfig.firm.name}
            </p>
            <p className="mt-2.5 max-w-xs text-[15px] leading-[1.72] text-[#E2E8F0]">
              Assessoria e consultoria jurídica para pessoas e empresas em Tangará da Serra, Mato Grosso.
            </p>
            <a
              href={siteConfig.contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2.5 text-[15px] font-medium text-[#FFFFFF] transition-colors hover:text-[#E8D7B8]"
            >
              <Instagram className="w-4 h-4 text-[#C5A572]" strokeWidth={1.8} aria-hidden="true" />
              <span>{siteConfig.contact.instagramHandle}</span>
              <ArrowUpRight className="w-4 h-4 text-[#C5A572]" strokeWidth={1.8} aria-hidden="true" />
            </a>
          </div>

          {/* Coluna 2: Navegação */}
          <div className="lg:col-span-2">
            <h2 className="font-sans text-[13px] font-semibold tracking-[0.16em] uppercase text-[#E8D7B8]">
              Navegação
            </h2>
            <ul className="mt-5 space-y-3.5 text-[15.5px] text-[#E2E8F0]">
              <li>
                <Link to="/" className="transition-colors hover:text-[#FFFFFF]">
                  Início
                </Link>
              </li>
              <li>
                <a
                  href="/#sobre"
                  onClick={(e) => handleSectionLink(e, 'sobre')}
                  className="transition-colors hover:text-[#FFFFFF]"
                >
                  Sobre o escritório
                </a>
              </li>
              <li>
                <a
                  href="/#areas-de-atuacao"
                  onClick={(e) => handleSectionLink(e, 'areas-de-atuacao')}
                  className="transition-colors hover:text-[#FFFFFF]"
                >
                  Áreas de atuação
                </a>
              </li>
              <li>
                <a
                  href="/#socios"
                  onClick={(e) => handleSectionLink(e, 'socios')}
                  className="transition-colors hover:text-[#FFFFFF]"
                >
                  Os sócios
                </a>
              </li>
              <li>
                <a
                  href="/#contato"
                  onClick={(e) => handleSectionLink(e, 'contato')}
                  className="transition-colors hover:text-[#FFFFFF]"
                >
                  Contato
                </a>
              </li>
              <li>
                <Link
                  to="/politica-de-privacidade"
                  className="transition-colors hover:text-[#FFFFFF]"
                >
                  Política de Privacidade
                </Link>
              </li>
            </ul>
          </div>

          {/* Coluna 3: Áreas de Atuação */}
          <div className="lg:col-span-3">
            <h2 className="font-sans text-[13px] font-semibold tracking-[0.16em] uppercase text-[#E8D7B8]">
              Áreas de atuação
            </h2>
            <ul className="mt-5 space-y-3.5 text-[15.5px] text-[#E2E8F0]">
              {siteConfig.practiceAreas.map((area) => (
                <li key={area.id}>
                  <Link
                    to={area.path}
                    className="transition-colors hover:text-[#FFFFFF]"
                  >
                    {area.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Coluna 4: Contato e Localização */}
          <div className="lg:col-span-3">
            <h2 className="font-sans text-[13px] font-semibold tracking-[0.16em] uppercase text-[#E8D7B8]">
              Atendimento
            </h2>
            <ul className="mt-5 space-y-4 text-[15px] text-[#E2E8F0]">
              <li>
                <button
                  type="button"
                  onClick={() => openContactModal()}
                  className="inline-flex items-center gap-2.5 text-left font-medium text-[#FFFFFF] transition-colors hover:text-[#E8D7B8]"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#C5A572] shrink-0" />
                  <span>WhatsApp: {siteConfig.contact.whatsappDisplay}</span>
                </button>
              </li>

              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#C5A572] shrink-0 mt-1" strokeWidth={1.8} aria-hidden="true" />
                <div className="flex flex-col gap-1.5 tabular-nums">
                  {siteConfig.contact.secondaryPhones.map((phone) => (
                    <a
                      key={phone.href}
                      href={phone.href}
                      onClick={() => trackGenericEvent('phone_click')}
                      className="transition-colors hover:text-[#FFFFFF]"
                    >
                      {phone.display}
                    </a>
                  ))}
                </div>
              </li>

              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C5A572] shrink-0 mt-1" strokeWidth={1.8} aria-hidden="true" />
                <span className="leading-relaxed">
                  {siteConfig.contact.address}
                </span>
              </li>

              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#C5A572] shrink-0 mt-1" strokeWidth={1.8} aria-hidden="true" />
                <span className="leading-relaxed">
                  {siteConfig.contact.hours}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Faixa inferior institucional + espaço preparado para registros profissionais */}
        <div className="mt-14 pt-8 border-t border-[#FFFFFF]/15 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1.5">
            <p className="text-[14px] text-[#E2E8F0]">
              {siteConfig.firm.copyright}
            </p>
            {siteConfig.firm.professionalRegistrationSlot ? (
              <p className="text-[13.5px] text-[#CBD5E1]">
                {siteConfig.firm.professionalRegistrationSlot}
              </p>
            ) : (
              <p
                className="text-[13.5px] text-[#CBD5E1]"
                data-registration-slot="pending-validation"
              >
                Informações institucionais sujeitas à inclusão dos registros profissionais aplicáveis antes da publicação oficial.
              </p>
            )}
          </div>

          <div className="flex items-center gap-6 text-[14.5px]">
            <Link
              to="/politica-de-privacidade"
              className="font-medium text-[#E8D7B8] transition-colors hover:text-[#FFFFFF]"
            >
              Política de Privacidade
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
