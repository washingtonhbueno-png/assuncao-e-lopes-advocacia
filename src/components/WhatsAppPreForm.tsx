import React, {useEffect, useId, useState} from 'react';
import {AlertCircle, ArrowUpRight, ShieldCheck} from 'lucide-react';
import {
  ClientProfileOption,
  ContactInterestOption,
  buildWhatsAppRedirectUrl,
  siteConfig,
} from '../config/siteConfig';
import {trackGenericEvent} from '../utils/analytics';
import {WhatsAppIcon} from './WhatsAppIcon';

interface FormErrors {
  name?: string;
  profile?: string;
  area?: string;
}

interface WhatsAppPreFormProps {
  initialArea: ContactInterestOption | '';
  nameInputRef?: React.RefObject<HTMLInputElement | null>;
  compact?: boolean;
}

/**
 * Componente único e centralizado do pré-formulário de atendimento via WhatsApp.
 * Compartilhado pelo modal centralizado e pelo painel flutuante ancorado.
 * Não armazena dados em banco, cookies, localStorage ou sessionStorage.
 */
export function WhatsAppPreForm({
  initialArea,
  nameInputRef,
  compact = false,
}: WhatsAppPreFormProps) {
  const uid = useId();
  const [name, setName] = useState('');
  const [profile, setProfile] = useState<ClientProfileOption | ''>('');
  const [area, setArea] = useState<ContactInterestOption | ''>(initialArea);
  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedUrl, setPreparedUrl] = useState<string | null>(null);

  useEffect(() => {
    setArea(initialArea);
    setErrors({});
    setPreparedUrl(null);
  }, [initialArea]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!name.trim()) {
      nextErrors.name = 'Informe seu nome para iniciar o atendimento.';
    }
    if (!profile) {
      nextErrors.profile = 'Selecione pessoa física ou empresa.';
    }
    if (!area) {
      nextErrors.area = 'Selecione a área jurídica de interesse.';
    }
    return nextErrors;
  };

  const triggerWhatsAppLink = (url: string) => {
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const url = buildWhatsAppRedirectUrl({
      name: name.trim(),
      profile: profile as ClientProfileOption,
      area: area as ContactInterestOption,
    });

    setErrors({});
    setPreparedUrl(url);
    trackGenericEvent('whatsapp_redirect');
    triggerWhatsAppLink(url);
  };

  const nameId = `${uid}-name`;
  const nameErrId = `${uid}-name-error`;
  const areaId = `${uid}-area`;
  const areaErrId = `${uid}-area-error`;

  if (preparedUrl) {
    return (
      <div className="space-y-5">
        <div className="rounded-md border border-[#C5A572]/55 bg-[#F8F6F1] p-5">
          <p className="font-serif text-[21px] font-semibold text-[#0B1929]">
            Mensagem preparada no WhatsApp
          </p>
          <p className="mt-2 text-[14.5px] leading-relaxed text-[#142C44]">
            Sua mensagem foi preenchida no WhatsApp para que você revise e confirme o envio diretamente pelo aplicativo. Nenhum dado informado foi armazenado por este site.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <a
            href={preparedUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-1 min-h-[48px] items-center justify-center gap-2 rounded-md bg-[#128C7E] px-5 py-3 text-[15px] font-semibold text-[#FFFFFF] transition-colors duration-200 hover:bg-[#0E7569]"
          >
            <WhatsAppIcon className="w-4 h-4 shrink-0" />
            <span>Abrir WhatsApp</span>
            <ArrowUpRight className="w-4 h-4 shrink-0" strokeWidth={2} aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => setPreparedUrl(null)}
            className="inline-flex min-h-[48px] items-center justify-center rounded-md border border-[#0B1929]/25 px-5 py-3 text-[14.5px] font-semibold text-[#0B1929] transition-colors hover:border-[#0B1929]"
          >
            Editar dados
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={compact ? 'space-y-4' : 'space-y-5'}
    >
      {/* Campo 01: Seu nome */}
      <div>
        <label
          htmlFor={nameId}
          className="block text-[14px] font-semibold text-[#0B1929]"
        >
          {siteConfig.contactForm.nameLabel}
          <span className="text-[#C5A572] ml-1" aria-hidden="true">*</span>
        </label>
        <input
          ref={nameInputRef}
          id={nameId}
          type="text"
          required
          autoComplete="name"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            if (errors.name) setErrors((prev) => ({...prev, name: undefined}));
          }}
          placeholder={siteConfig.contactForm.namePlaceholder}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? nameErrId : undefined}
          className={`mt-1.5 w-full rounded-md bg-[#FFFFFF] border px-3.5 py-3 text-[16px] text-[#0B1929] placeholder:text-[#64748B] transition-colors focus:outline-none ${
            errors.name
              ? 'border-[#991B1B] focus:border-[#991B1B]'
              : 'border-[#0B1929]/22 focus:border-[#142C44]'
          }`}
        />
        {errors.name && (
          <p
            id={nameErrId}
            role="alert"
            className="mt-1.5 flex items-center gap-1.5 text-[13px] text-[#991B1B]"
          >
            <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{errors.name}</span>
          </p>
        )}
      </div>

      {/* Campo 02: Pessoa física ou Empresa */}
      <fieldset>
        <legend className="block text-[14px] font-semibold text-[#0B1929]">
          {siteConfig.contactForm.profileLabel}
          <span className="text-[#C5A572] ml-1" aria-hidden="true">*</span>
        </legend>
        <div
          role="radiogroup"
          aria-label={siteConfig.contactForm.profileLabel}
          className="mt-2 grid grid-cols-2 gap-2.5"
        >
          {siteConfig.contactForm.profileOptions.map((option) => {
            const selected = profile === option;
            return (
              <button
                key={option}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => {
                  setProfile(option);
                  if (errors.profile) {
                    setErrors((prev) => ({...prev, profile: undefined}));
                  }
                }}
                className={`min-h-[46px] rounded-md flex items-center justify-center px-3 py-2.5 text-[14.5px] font-semibold border transition-colors ${
                  selected
                    ? 'bg-[#0B1929] text-[#FFFFFF] border-[#0B1929]'
                    : 'bg-[#F8F6F1] text-[#0B1929] border-[#0B1929]/18 hover:border-[#C5A572]'
                }`}
              >
                {option}
              </button>
            );
          })}
        </div>
        {errors.profile && (
          <p
            role="alert"
            className="mt-1.5 flex items-center gap-1.5 text-[13px] text-[#991B1B]"
          >
            <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{errors.profile}</span>
          </p>
        )}
      </fieldset>

      {/* Campo 03: Área jurídica */}
      <div>
        <label
          htmlFor={areaId}
          className="block text-[14px] font-semibold text-[#0B1929]"
        >
          {siteConfig.contactForm.areaLabel}
          <span className="text-[#C5A572] ml-1" aria-hidden="true">*</span>
        </label>
        <select
          id={areaId}
          required
          value={area}
          onChange={(e) => {
            setArea(e.target.value as ContactInterestOption | '');
            if (errors.area) setErrors((prev) => ({...prev, area: undefined}));
          }}
          aria-invalid={Boolean(errors.area)}
          aria-describedby={errors.area ? areaErrId : undefined}
          className={`mt-1.5 w-full rounded-md bg-[#FFFFFF] border px-3.5 py-3 text-[16px] text-[#0B1929] transition-colors focus:outline-none ${
            errors.area
              ? 'border-[#991B1B] focus:border-[#991B1B]'
              : 'border-[#0B1929]/22 focus:border-[#142C44]'
          }`}
        >
          <option value="" disabled>
            Selecione uma opção
          </option>
          {siteConfig.contactForm.areaOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        {errors.area && (
          <p
            id={areaErrId}
            role="alert"
            className="mt-1.5 flex items-center gap-1.5 text-[13px] text-[#991B1B]"
          >
            <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{errors.area}</span>
          </p>
        )}
      </div>

      {/* Aviso de privacidade */}
      <p className="flex items-start gap-2.5 rounded-md text-[13.5px] leading-relaxed text-[#142C44] bg-[#F8F6F1] px-3.5 py-3 border border-[#C5A572]/40">
        <ShieldCheck
          className="w-4 h-4 text-[#C5A572] shrink-0 mt-0.5"
          strokeWidth={1.9}
          aria-hidden="true"
        />
        <span>{siteConfig.contactForm.confidentialityNote}</span>
      </p>

      {/* Botão principal: Verde WhatsApp com alto contraste */}
      <button
        type="submit"
        className="w-full min-h-[50px] rounded-md inline-flex items-center justify-center gap-2.5 bg-[#128C7E] px-6 py-3.5 text-[15px] font-semibold tracking-[0.01em] text-[#FFFFFF] transition-colors duration-200 hover:bg-[#0E7569] active:scale-[0.99]"
      >
        <WhatsAppIcon className="w-5 h-5 shrink-0" />
        <span>{siteConfig.contactForm.submitLabel}</span>
      </button>
    </form>
  );
}
