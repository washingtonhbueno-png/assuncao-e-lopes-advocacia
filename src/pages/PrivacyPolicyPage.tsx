import {Link} from 'react-router-dom';
import {ChevronRight} from 'lucide-react';
import {siteConfig} from '../config/siteConfig';
import {useContactModal} from '../context/ContactModalContext';
import {SeoHead} from '../components/SeoHead';
import {trackGenericEvent} from '../utils/analytics';

export function PrivacyPolicyPage() {
  const {openContactModal} = useContactModal();

  return (
    <>
      <SeoHead
        title="Política de Privacidade | Assunção e Lopes Advocacia"
        description="Política de Privacidade preliminar do site institucional da Assunção e Lopes Advocacia, em conformidade com os princípios da LGPD."
        path="/politica-de-privacidade"
      />

      <div className="bg-[#F8F6F1] border-b border-[#0B1929]/10">
        <div className="mx-auto max-w-[920px] px-4 sm:px-6 lg:px-10 py-3.5">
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
              <li aria-current="page" className="text-[#0B1929] font-semibold">
                Política de Privacidade
              </li>
            </ol>
          </nav>
        </div>
      </div>

      <section className="bg-[#0B1929] text-[#FFFFFF] border-b border-[#C5A572]/40">
        <div className="mx-auto max-w-[920px] px-4 sm:px-6 lg:px-10 py-12 sm:py-16">
          <p className="text-[13px] font-semibold tracking-[0.18em] uppercase text-[#C5A572]">
            Transparência e proteção de dados
          </p>
          <h1 className="mt-3 font-serif text-[clamp(2.15rem,3.6vw,3.15rem)] leading-[1.1] font-semibold text-[#FFFFFF]">
            Política de Privacidade
          </h1>
          <p className="mt-5 text-[15px] leading-relaxed text-[#E2E8F0] border border-[#C5A572]/40 bg-[#142C44]/70 px-5 py-4">
            <strong className="text-[#E8D7B8]">Versão preliminar:</strong> este documento tem caráter informativo preliminar e deverá ser revisado e validado pelos responsáveis pelo escritório antes da publicação definitiva no domínio oficial.
          </p>
        </div>
      </section>

      <section className="bg-[#FFFFFF]">
        <div className="mx-auto max-w-[920px] px-4 sm:px-6 lg:px-10 py-14 sm:py-20">
          <div className="space-y-10 text-[16.5px] leading-[1.8] text-[#1E293B]">
            <article>
              <h2 className="font-serif text-[26px] sm:text-[29px] font-semibold text-[#0B1929]">
                1. Finalidade institucional do site
              </h2>
              <p className="mt-3">
                Este site tem finalidade exclusivamente institucional e informativa, destinada a apresentar o escritório <strong className="text-[#0B1929]">{siteConfig.firm.name}</strong>, informar sobre suas áreas de atuação jurídica — Direito Tributário, Direito Empresarial, Direito Civil e Direito Penal — e disponibilizar os canais oficiais de contato e localização em Tangará da Serra, Mato Grosso.
              </p>
              <p className="mt-3">
                A navegação neste ambiente respeita os princípios da Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018 — LGPD) e as normas aplicáveis à publicidade e informação jurídica.
              </p>
            </article>

            <article>
              <h2 className="font-serif text-[26px] sm:text-[29px] font-semibold text-[#0B1929]">
                2. Funcionamento do pré-formulário de atendimento
              </h2>
              <p className="mt-3">
                Para facilitar o início do contato, os botões principais deste site abrem um pré-formulário objetivo que solicita exclusivamente o nome pelo qual o visitante deseja ser chamado, o perfil de atendimento (pessoa física ou empresa) e a área jurídica de interesse.
              </p>
              <p className="mt-3">
                Não são solicitados documentos pessoais, CPF, RG, telefone, e-mail ou relatos detalhados sobre o caso jurídico. Recomenda-se que informações confidenciais ou sensíveis não sejam inseridas neste pré-formulário inicial.
              </p>
            </article>

            <article>
              <h2 className="font-serif text-[26px] sm:text-[29px] font-semibold text-[#0B1929]">
                3. Ausência de armazenamento de dados pelo site
              </h2>
              <p className="mt-3">
                O pré-formulário opera integralmente no navegador do visitante. Os dados digitados são utilizados apenas no momento do preenchimento para compor o texto inicial da mensagem de contato e <strong className="text-[#0B1929]">não são armazenados</strong> em banco de dados, servidores próprios, cookies, armazenamento local do navegador (localStorage ou sessionStorage) ou plataformas externas por este site.
              </p>
            </article>

            <article>
              <h2 className="font-serif text-[26px] sm:text-[29px] font-semibold text-[#0B1929]">
                4. Redirecionamento para o WhatsApp
              </h2>
              <p className="mt-3">
                Ao clicar em “Continuar pelo WhatsApp”, o navegador redireciona o visitante para o aplicativo ou versão web do WhatsApp com a mensagem previamente preenchida, permitindo que o próprio visitante revise o conteúdo antes de decidir pelo envio.
              </p>
              <p className="mt-3">
                A partir do acesso ao WhatsApp, o tratamento das mensagens trocadas passa a observar também os termos de serviço e a política de privacidade da plataforma WhatsApp, além do sigilo profissional inerente à advocacia no atendimento prestado pelo escritório.
              </p>
            </article>

            <article>
              <h2 className="font-serif text-[26px] sm:text-[29px] font-semibold text-[#0B1929]">
                5. Serviços externos de localização e mapas
              </h2>
              <p className="mt-3">
                Para apresentar a localização do escritório e disponibilizar a opção de traçar rotas (“Como chegar”), este site pode integrar recursos do Google Maps Platform. A utilização desses recursos está sujeita aos{' '}
                <a
                  href="https://maps.google.com/help/terms_maps/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#142C44] underline decoration-[#C5A572] underline-offset-4 hover:text-[#0B1929]"
                >
                  Termos de Serviço Adicionais do Google Maps
                </a>{' '}
                e à{' '}
                <a
                  href="https://policies.google.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#142C44] underline decoration-[#C5A572] underline-offset-4 hover:text-[#0B1929]"
                >
                  Política de Privacidade do Google
                </a>
                . Este site não coleta nem armazena a geolocalização do visitante.
              </p>
            </article>

            <article>
              <h2 className="font-serif text-[26px] sm:text-[29px] font-semibold text-[#0B1929]">
                6. Canais de contato para assuntos de privacidade
              </h2>
              <p className="mt-3">
                Para dúvidas, solicitações ou informações relacionadas à privacidade e ao tratamento de dados pessoais no âmbito institucional, o visitante pode entrar em contato pelos canais oficiais do escritório:
              </p>
              <ul className="mt-4 space-y-2.5 text-[#0B1929]">
                <li>
                  <strong>WhatsApp:</strong>{' '}
                  <button
                    type="button"
                    onClick={() => openContactModal()}
                    className="font-semibold text-[#142C44] underline decoration-[#C5A572] underline-offset-4 hover:text-[#0B1929]"
                  >
                    {siteConfig.contact.whatsappDisplay}
                  </button>
                </li>
                <li>
                  <strong>Telefones:</strong>{' '}
                  {siteConfig.contact.secondaryPhones.map((phone, index) => (
                    <span key={phone.href}>
                      {index > 0 ? ' | ' : ''}
                      <a
                        href={phone.href}
                        onClick={() => trackGenericEvent('phone_click')}
                        className="font-semibold text-[#142C44] underline decoration-[#C5A572] underline-offset-4 hover:text-[#0B1929]"
                      >
                        {phone.display}
                      </a>
                    </span>
                  ))}
                </li>
                <li>
                  <strong>Endereço:</strong> {siteConfig.contact.address}
                </li>
                <li>
                  <strong>Horário de atendimento:</strong> {siteConfig.contact.hours}
                </li>
              </ul>
            </article>
          </div>

          <div className="mt-14 pt-8 border-t border-[#0B1929]/12 flex flex-wrap items-center justify-between gap-4">
            <Link
              to="/"
              className="text-[14.5px] font-semibold text-[#0B1929] transition-colors hover:text-[#142C44]"
            >
              ← Voltar à página inicial
            </Link>
            <p className="text-[13.5px] text-[#64748B]">
              Texto preliminar sujeito à revisão antes da publicação oficial.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
