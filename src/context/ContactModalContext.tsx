import React, {createContext, useCallback, useContext, useState} from 'react';
import {ContactInterestOption} from '../config/siteConfig';
import {trackGenericEvent} from '../utils/analytics';

export type ContactSurfaceMode = 'modal' | 'floating' | null;

interface ContactModalContextValue {
  mode: ContactSurfaceMode;
  isOpen: boolean;
  isModalOpen: boolean;
  isFloatingOpen: boolean;
  mobileNavOpen: boolean;
  initialArea: ContactInterestOption | '';
  openContactModal: (preselectedArea?: ContactInterestOption) => void;
  openFloatingPanel: (preselectedArea?: ContactInterestOption) => void;
  closeContact: () => void;
  /** Alias preservado para compatibilidade */
  closeContactModal: () => void;
  setMobileNavOpen: (open: boolean) => void;
}

const ContactModalContext = createContext<ContactModalContextValue | undefined>(undefined);

export function ContactModalProvider({children}: {children: React.ReactNode}) {
  const [mode, setMode] = useState<ContactSurfaceMode>(null);
  const [initialArea, setInitialArea] = useState<ContactInterestOption | ''>('');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const openContactModal = useCallback((preselectedArea?: ContactInterestOption) => {
    setInitialArea(preselectedArea ?? '');
    setMode('modal');
    trackGenericEvent('contact_form_open');
  }, []);

  const openFloatingPanel = useCallback((preselectedArea?: ContactInterestOption) => {
    setInitialArea(preselectedArea ?? '');
    setMode('floating');
    trackGenericEvent('contact_form_open');
  }, []);

  const closeContact = useCallback(() => {
    setMode(null);
  }, []);

  return (
    <ContactModalContext.Provider
      value={{
        mode,
        isOpen: mode !== null,
        isModalOpen: mode === 'modal',
        isFloatingOpen: mode === 'floating',
        mobileNavOpen,
        initialArea,
        openContactModal,
        openFloatingPanel,
        closeContact,
        closeContactModal: closeContact,
        setMobileNavOpen,
      }}
    >
      {children}
    </ContactModalContext.Provider>
  );
}

export function useContactModal(): ContactModalContextValue {
  const context = useContext(ContactModalContext);
  if (!context) {
    throw new Error('useContactModal deve ser utilizado dentro de ContactModalProvider.');
  }
  return context;
}
