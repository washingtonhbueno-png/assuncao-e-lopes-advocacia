import React, {useEffect, useRef, useState} from 'react';
import {Link, useLocation, useNavigate} from 'react-router-dom';
import {ChevronDown, Menu, X} from 'lucide-react';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {ContactInterestOption, siteConfig} from '../config/siteConfig';
import {useContactModal} from '../context/ContactModalContext';
import {FirmLogo} from './FirmLogo';

export function Header() {
  const {openContactModal, setMobileNavOpen} = useContactModal();
  const location = useLocation();
  const navigate = useNavigate();
  const prefersReducedMotion = useReducedMotion();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [desktopAreasOpen, setDesktopAreasOpen] = useState(false);
  const [mobileAreasOpen, setMobileAreasOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);

  const activePracticeArea = siteConfig.practiceAreas.find(
    (area) => area.path === location.pathname
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setDesktopAreasOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDesktopAreasOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDesktopAreasOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  useEffect(() => {
    setMobileNavOpen(mobileMenuOpen);
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      setMobileNavOpen(false);
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen, setMobileNavOpen]);

  const handleSectionLink = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    setDesktopAreasOpen(false);

    if (location.pathname === '/') {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({behavior: 'smooth', block: 'start'});
      }
    } else {
      navigate(`/#${sectionId}`);
    }
  };

  const handleOpenContact = () => {
    setMobileMenuOpen(false);
    openContactModal(activePracticeArea?.title as ContactInterestOption | undefined);
  };

  const isAreasActive = Boolean(activePracticeArea);

  return (
    <header
      className={`sticky top-0 z-40 w-full bg-[#FFFFFF] border-b border-[#C5A572]/45 transition-shadow duration-200 ${
        scrolled ? 'shadow-[0_6px_24px_rgba(11,25,41,0.08)]' : ''
      }`}
    >
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-6 px-4 sm:px-6 lg:px-10 py-1.5 sm:py-2 lg:py-2.5">
        {/* Zona 1: Logo Oficial com presença institucional real e zero recorte */}
        <Link
          to="/"
          aria-label="Assunção e Lopes Advocacia — Página inicial"
          className="inline-flex items-center shrink-0 py-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A572] focus-visible:ring-offset-2"
        >
          <FirmLogo placement="header" />
        </Link>

        {/* Zona 2: Menu Desktop (5 itens em linha única com legibilidade superior) */}
        <nav
          aria-label="Navegação principal"
          className="hidden lg:flex items-center gap-7 xl:gap-9 text-[15px] font-medium text-[#142C44]"
        >
          <Link
            to="/"
            className={`whitespace-nowrap shrink-0 py-2 border-b-2 transition-colors duration-150 hover:text-[#0B1929] ${
              location.pathname === '/'
                ? 'text-[#0B1929] font-semibold border-[#C5A572]'
                : 'border-transparent hover:border-[#C5A572]/55'
            }`}
          >
            Início
          </Link>

          <a
            href="/#sobre"
            onClick={(e) => handleSectionLink(e, 'sobre')}
            className="whitespace-nowrap shrink-0 py-2 border-b-2 border-transparent transition-colors duration-150 hover:text-[#0B1929] hover:border-[#C5A572]/55"
          >
            Sobre o escritório
          </a>

          {/* Dropdown Áreas de atuação */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setDesktopAreasOpen(true)}
            onMouseLeave={() => setDesktopAreasOpen(false)}
          >
            <button
              type="button"
              aria-expanded={desktopAreasOpen}
              aria-haspopup="true"
              onClick={() => setDesktopAreasOpen((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 py-2 border-b-2 transition-colors duration-150 hover:text-[#0B1929] ${
                isAreasActive
                  ? 'text-[#0B1929] font-semibold border-[#C5A572]'
                  : 'border-transparent hover:border-[#C5A572]/55'
              }`}
            >
              <span>Áreas de atuação</span>
              <ChevronDown
                className={`w-4 h-4 text-[#C5A572] transition-transform duration-200 ${
                  desktopAreasOpen ? 'rotate-180' : ''
                }`}
                strokeWidth={2}
                aria-hidden="true"
              />
            </button>

            <AnimatePresence>
              {desktopAreasOpen && (
                <motion.div
                  role="menu"
                  initial={prefersReducedMotion ? false : {opacity: 0, y: 6}}
                  animate={{opacity: 1, y: 0}}
                  exit={prefersReducedMotion ? undefined : {opacity: 0, y: 4}}
                  transition={{duration: 0.18, ease: [0.16, 1, 0.3, 1]}}
                  className="absolute left-0 top-full pt-2.5 w-68"
                >
                  <div className="bg-[#FFFFFF] border border-[#0B1929]/12 border-t-2 border-t-[#C5A572] py-2 shadow-[0_14px_36px_rgba(11,25,41,0.12)]">
                    {siteConfig.practiceAreas.map((area) => {
                      const isCurrent = location.pathname === area.path;
                      return (
                        <Link
                          key={area.id}
                          to={area.path}
                          role="menuitem"
                          onClick={() => setDesktopAreasOpen(false)}
                          className={`block px-5 py-3 text-[15px] transition-colors duration-150 ${
                            isCurrent
                              ? 'bg-[#F8F6F1] text-[#0B1929] font-semibold'
                              : 'text-[#142C44] hover:bg-[#F8F6F1] hover:text-[#0B1929]'
                          }`}
                        >
                          {area.title}
                        </Link>
                      );
                    })}
                    <div className="my-1.5 border-t border-[#0B1929]/8" />
                    <a
                      href="/#areas-de-atuacao"
                      role="menuitem"
                      onClick={(e) => handleSectionLink(e, 'areas-de-atuacao')}
                      className="block px-5 py-2.5 text-[14px] font-medium text-[#475569] hover:text-[#0B1929] transition-colors"
                    >
                      Ver todas as áreas
                    </a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <a
            href="/#socios"
            onClick={(e) => handleSectionLink(e, 'socios')}
            className="whitespace-nowrap shrink-0 py-2 border-b-2 border-transparent transition-colors duration-150 hover:text-[#0B1929] hover:border-[#C5A572]/55"
          >
            Os sócios
          </a>

          <a
            href="/#contato"
            onClick={(e) => handleSectionLink(e, 'contato')}
            className="whitespace-nowrap shrink-0 py-2 border-b-2 border-transparent transition-colors duration-150 hover:text-[#0B1929] hover:border-[#C5A572]/55"
          >
            Contato
          </a>
        </nav>

        {/* Zona 3: CTA Principal Desktop + Hambúrguer Mobile */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleOpenContact}
            className="hidden lg:inline-flex min-h-[46px] items-center justify-center bg-[#0B1929] px-6 py-3 text-[14.5px] font-semibold tracking-[0.015em] text-[#FFFFFF] whitespace-nowrap shrink-0 border border-[#0B1929] transition-colors duration-200 hover:bg-[#142C44] hover:border-[#C5A572] active:bg-[#0B1929] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A572] focus-visible:ring-offset-2"
          >
            Fale com nosso escritório
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu de navegação'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            className="inline-flex lg:hidden h-12 w-12 items-center justify-center border border-[#0B1929]/18 text-[#0B1929] transition-colors hover:bg-[#F8F6F1] active:bg-[#E8D7B8]/25"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" strokeWidth={1.9} aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" strokeWidth={1.9} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Menu Mobile alinhado exatamente abaixo da barra do cabeçalho */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={prefersReducedMotion ? false : {opacity: 0, y: -8}}
            animate={{opacity: 1, y: 0}}
            exit={prefersReducedMotion ? undefined : {opacity: 0, y: -8}}
            transition={{duration: 0.22, ease: [0.16, 1, 0.3, 1]}}
            className="lg:hidden absolute inset-x-0 top-full h-[calc(100dvh-100%)] z-40 bg-[#FFFFFF] border-t border-[#C5A572]/45 overflow-y-auto shadow-[0_18px_36px_rgba(11,25,41,0.12)]"
          >
            <nav
              aria-label="Navegação mobile"
              className="flex flex-col px-6 py-5 divide-y divide-[#0B1929]/10"
            >
              <Link
                to="/"
                onClick={() => setMobileMenuOpen(false)}
                className="py-4 text-[16.5px] font-semibold text-[#0B1929]"
              >
                Início
              </Link>

              <a
                href="/#sobre"
                onClick={(e) => handleSectionLink(e, 'sobre')}
                className="py-4 text-[16.5px] font-semibold text-[#0B1929]"
              >
                Sobre o escritório
              </a>

              <div className="py-4">
                <button
                  type="button"
                  aria-expanded={mobileAreasOpen}
                  onClick={() => setMobileAreasOpen((prev) => !prev)}
                  className="flex w-full items-center justify-between text-[16.5px] font-semibold text-[#0B1929]"
                >
                  <span>Áreas de atuação</span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#C5A572] transition-transform duration-200 ${
                      mobileAreasOpen ? 'rotate-180' : ''
                    }`}
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                </button>

                {mobileAreasOpen && (
                  <div className="mt-3 pl-4 flex flex-col gap-1 border-l-2 border-[#C5A572]">
                    {siteConfig.practiceAreas.map((area) => (
                      <Link
                        key={area.id}
                        to={area.path}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`py-2.5 text-[15.5px] ${
                          location.pathname === area.path
                            ? 'text-[#0B1929] font-semibold'
                            : 'text-[#475569] hover:text-[#0B1929]'
                        }`}
                      >
                        {area.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <a
                href="/#socios"
                onClick={(e) => handleSectionLink(e, 'socios')}
                className="py-4 text-[16.5px] font-semibold text-[#0B1929]"
              >
                Os sócios
              </a>

              <a
                href="/#contato"
                onClick={(e) => handleSectionLink(e, 'contato')}
                className="py-4 text-[16.5px] font-semibold text-[#0B1929]"
              >
                Contato
              </a>

              <div className="pt-6 pb-12">
                <button
                  type="button"
                  onClick={handleOpenContact}
                  className="w-full min-h-[50px] bg-[#0B1929] px-6 py-3.5 text-[15.5px] font-semibold text-[#FFFFFF] transition-colors hover:bg-[#142C44]"
                >
                  Fale com nosso escritório
                </button>
                <div className="mt-5 pt-4 border-t border-[#0B1929]/10 text-[14px] text-[#475569] space-y-1">
                  <p className="font-semibold text-[#142C44]">{siteConfig.firm.cityState}</p>
                  <p>{siteConfig.contact.hoursShort}</p>
                </div>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
