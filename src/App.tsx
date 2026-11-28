import {useEffect, useState} from 'react';
import {BrowserRouter, Navigate, Route, Routes} from 'react-router-dom';
import {siteConfig} from './config/siteConfig';
import {ContactModalProvider} from './context/ContactModalContext';
import {Header} from './components/Header';
import {Footer} from './components/Footer';
import {ContactModal} from './components/ContactModal';
import {FloatingWhatsAppButton} from './components/FloatingWhatsAppButton';
import {ScrollManager} from './components/ScrollManager';
import {HomePage} from './pages/HomePage';
import {PracticeAreaPage} from './pages/PracticeAreaPage';
import {PrivacyPolicyPage} from './pages/PrivacyPolicyPage';

export default function App() {
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  useEffect(() => {
    const handleQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
  }, []);

  return (
    <BrowserRouter>
      <ContactModalProvider>
        <ScrollManager />
        <div className="min-h-screen flex flex-col bg-[#F8F6F1] text-[#0B1929]">
          {mapsQuotaExceeded && (
            <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
              <span>
                Google Maps Platform quota reached. If you are the app owner, visit{' '}
                <a
                  href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline font-semibold text-amber-950 hover:text-amber-800"
                >
                  maps developer site
                </a>{' '}
                for instructions to update your account.
              </span>
            </div>
          )}

          <Header />

          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              {siteConfig.practiceAreas.map((area) => (
                <Route
                  key={area.id}
                  path={area.path}
                  element={<PracticeAreaPage area={area} />}
                />
              ))}
              <Route path="/politica-de-privacidade" element={<PrivacyPolicyPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>

          <Footer />
          <ContactModal />
          <FloatingWhatsAppButton />
        </div>
      </ContactModalProvider>
    </BrowserRouter>
  );
}
