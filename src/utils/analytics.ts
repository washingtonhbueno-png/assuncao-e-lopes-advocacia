import {siteConfig} from '../config/siteConfig';

/**
 * Eventos genéricos preparados para futura integração com GA4, GTM ou Meta Pixel.
 *
 * REGRAS ESTRITAS DE PRIVACIDADE E PUBLICIDADE JURÍDICA:
 * - Ferramentas de rastreamento permanecem DESATIVADAS nesta versão preliminar.
 * - Nenhum identificador fictício é configurado.
 * - Esta função NUNCA aceita nomes, perfis, áreas jurídicas selecionadas,
 *   conteúdo de mensagens ou quaisquer dados pessoais/confidenciais.
 */
export type GenericTrackingEvent =
  | 'contact_form_open'
  | 'whatsapp_redirect'
  | 'phone_click'
  | 'directions_click';

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

export function trackGenericEvent(eventName: GenericTrackingEvent): void {
  if (!siteConfig.analytics.enabled) {
    return;
  }

  // Estrutura preparada para futura ativação após validação jurídica e de LGPD.
  if (typeof window === 'undefined') {
    return;
  }

  if (siteConfig.analytics.gtmId && Array.isArray(window.dataLayer)) {
    window.dataLayer.push({
      event: eventName,
    });
  }

  if (siteConfig.analytics.ga4Id && typeof window.gtag === 'function') {
    window.gtag('event', eventName);
  }

  if (siteConfig.analytics.metaPixelId && typeof window.fbq === 'function') {
    window.fbq('trackCustom', eventName);
  }
}
