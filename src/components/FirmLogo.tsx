import {siteConfig} from '../config/siteConfig';

interface FirmLogoProps {
  /** 'header' exibe sobre fundo branco; 'footer' acomoda em suporte claro proporcional sobre o azul-marinho */
  placement?: 'header' | 'footer';
  className?: string;
}

/**
 * Renderiza a logo oficial derivada com remoção exclusiva das margens externas vazias
 * (286x179, proporção 1.60:1), preservando integralmente símbolo, nome e "ADVOCACIA"
 * com object-fit: contain e zero recorte.
 */
export function FirmLogo({placement = 'header', className = ''}: FirmLogoProps) {
  if (placement === 'footer') {
    return (
      <span
        className={`inline-flex items-center justify-center bg-[#FFFFFF] border border-[#C5A572]/55 px-6 py-4 shrink-0 select-none ${className}`}
      >
        <img
          src={siteConfig.assets.logo.src}
          alt={siteConfig.assets.logo.alt}
          width={siteConfig.assets.logo.width}
          height={siteConfig.assets.logo.height}
          decoding="async"
          referrerPolicy="no-referrer"
          className="w-[184px] sm:w-[204px] h-auto object-contain block"
        />
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center shrink-0 select-none ${className}`}>
      <img
        src={siteConfig.assets.logo.src}
        alt={siteConfig.assets.logo.alt}
        width={siteConfig.assets.logo.width}
        height={siteConfig.assets.logo.height}
        decoding="async"
        referrerPolicy="no-referrer"
        className="w-[136px] sm:w-[152px] lg:w-[172px] xl:w-[184px] h-auto object-contain block"
      />
    </span>
  );
}
