import {useCallback, useEffect, useState} from 'react';
import {
  APIProvider,
  APILoadingStatus,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import {Crosshair, ExternalLink, MapPin, Navigation} from 'lucide-react';
import {siteConfig} from '../config/siteConfig';
import {trackGenericEvent} from '../utils/analytics';

type MapViewMode = 'hybrid' | 'roadmap';

interface ResolvedOfficeLocation {
  position: {lat: number; lng: number};
  formattedAddress: string;
}

/**
 * Resolve o endereço oficial do escritório em tempo real via Places API (New)
 * sem inventar coordenadas geográficas no código-fonte.
 */
function SatelliteMapCanvas({
  viewMode,
  onFallbackNeeded,
}: {
  viewMode: MapViewMode;
  onFallbackNeeded: () => void;
}) {
  const apiStatus = useApiLoadingStatus();
  const placesLib = useMapsLibrary('places');
  const map = useMap();
  const [markerRef, marker] = useAdvancedMarkerRef();

  const [resolved, setResolved] = useState<ResolvedOfficeLocation | null>(null);
  const [loadingPlace, setLoadingPlace] = useState(true);
  const [infoOpen, setInfoOpen] = useState(false);

  useEffect(() => {
    if (
      apiStatus === APILoadingStatus.FAILED ||
      apiStatus === APILoadingStatus.AUTH_FAILURE
    ) {
      onFallbackNeeded();
    }
  }, [apiStatus, onFallbackNeeded]);

  useEffect(() => {
    if (!placesLib) return;

    let cancelled = false;

    async function resolveOfficeAddress() {
      setLoadingPlace(true);
      try {
        const {places} = await placesLib!.Place.searchByText({
          textQuery: siteConfig.location.searchQuery,
          fields: ['location', 'displayName', 'formattedAddress'],
          region: 'br',
          language: 'pt-BR',
          maxResultCount: 1,
        });

        const firstPlace = places?.[0];
        if (!cancelled && firstPlace?.location) {
          setResolved({
            position: {
              lat: firstPlace.location.lat(),
              lng: firstPlace.location.lng(),
            },
            formattedAddress:
              firstPlace.formattedAddress || siteConfig.contact.address,
          });
        } else if (!cancelled) {
          onFallbackNeeded();
        }
      } catch (error) {
        const message = String(error);
        if (
          message.includes('RESOURCE_EXHAUSTED') ||
          message.includes('OVER_QUERY_LIMIT') ||
          message.includes('429')
        ) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        if (!cancelled) {
          onFallbackNeeded();
        }
      } finally {
        if (!cancelled) {
          setLoadingPlace(false);
        }
      }
    }

    resolveOfficeAddress();
    return () => {
      cancelled = true;
    };
  }, [placesLib, onFallbackNeeded]);

  const handleRecenter = useCallback(() => {
    if (map && resolved) {
      map.panTo(resolved.position);
      map.setZoom(18);
    }
  }, [map, resolved]);

  if (loadingPlace || !resolved) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-[#0B1929] px-6 text-center text-[#FFFFFF]">
        <MapPin className="w-6 h-6 text-[#C5A572]" strokeWidth={1.6} aria-hidden="true" />
        <p className="mt-3 text-[15px] text-[#D5DCE4]">
          Carregando visualização por satélite do endereço oficial...
        </p>
        <p className="mt-1.5 text-[13px] text-[#E8D7B8]/80">
          {siteConfig.contact.address}
        </p>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full">
      <GoogleMap
        defaultCenter={resolved.position}
        defaultZoom={18}
        mapId="DEMO_MAP_ID"
        mapTypeId={viewMode}
        gestureHandling="cooperative"
        mapTypeControl={false}
        streetViewControl={true}
        fullscreenControl={true}
        zoomControl={true}
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        style={{width: '100%', height: '100%'}}
      >
        <AdvancedMarker
          ref={markerRef}
          position={resolved.position}
          title={siteConfig.firm.name}
          onClick={() => setInfoOpen((prev) => !prev)}
        >
          <Pin
            background="#0B1929"
            borderColor="#C5A572"
            glyphColor="#E8D7B8"
            scale={1.15}
          />
        </AdvancedMarker>

        {infoOpen && marker && (
          <InfoWindow
            anchor={marker}
            maxWidth={270}
            onCloseClick={() => setInfoOpen(false)}
          >
            <div className="p-1.5 text-[#0B1929] font-sans">
              <p className="font-serif text-[16px] font-semibold leading-tight">
                {siteConfig.firm.name}
              </p>
              <p className="mt-1 text-[12.5px] leading-snug text-[#64748B]">
                {siteConfig.contact.address}
              </p>
              <a
                href={siteConfig.location.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackGenericEvent('directions_click')}
                className="mt-2.5 inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#142C44] underline underline-offset-2"
              >
                <span>Como chegar</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
            </div>
          </InfoWindow>
        )}
      </GoogleMap>

      {/* Botão discreto para centralizar novamente no escritório */}
      <button
        type="button"
        onClick={handleRecenter}
        aria-label="Centralizar mapa no endereço do escritório"
        title="Centralizar no escritório"
        className="absolute top-3 right-14 z-10 inline-flex h-10 w-10 items-center justify-center bg-[#FFFFFF] text-[#0B1929] border border-[#0B1929]/20 shadow-sm transition-colors hover:bg-[#F8F6F1]"
      >
        <Crosshair className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />
      </button>
    </div>
  );
}

function LocationFallbackPanel() {
  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#0B1929] p-8 sm:p-10 text-[#FFFFFF]">
      <div>
        <p className="text-[12px] font-semibold tracking-[0.16em] uppercase text-[#C5A572]">
          Localização do escritório
        </p>
        <h3 className="mt-3 font-serif text-[28px] sm:text-[34px] leading-[1.15] font-semibold text-[#FFFFFF]">
          {siteConfig.firm.name}
        </h3>
        <div className="mt-5 h-[2px] w-16 bg-[#C5A572]" />
        <p className="mt-6 text-[16.5px] leading-relaxed text-[#FFFFFF] max-w-md">
          {siteConfig.contact.addressStreetLine}
        </p>
        <p className="mt-1 text-[15.5px] text-[#D5DCE4]">
          {siteConfig.contact.addressCityLine}
        </p>
        <p className="mt-5 text-[14.5px] text-[#E8D7B8]">
          {siteConfig.contact.hours}
        </p>
      </div>

      <div className="mt-8 pt-6 border-t border-[#FFFFFF]/14 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="text-[13.5px] leading-relaxed text-[#D5DCE4] max-w-sm">
          Abra diretamente no Google Maps para consultar a visualização por satélite e iniciar sua rota até o escritório.
        </p>
        <a
          href={siteConfig.location.directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackGenericEvent('directions_click')}
          className="inline-flex items-center justify-center gap-2 bg-[#C5A572] px-6 py-3.5 text-[14px] font-semibold text-[#0B1929] whitespace-nowrap shrink-0 transition-colors hover:bg-[#E8D7B8]"
        >
          <Navigation className="w-4 h-4" strokeWidth={1.85} aria-hidden="true" />
          <span>Como chegar</span>
        </a>
      </div>
    </div>
  );
}

export function OfficeLocationMap() {
  const apiKey = siteConfig.location.googleMapsApiKey;
  const [viewMode, setViewMode] = useState<MapViewMode>('hybrid');
  const [useFallback, setUseFallback] = useState(!apiKey);

  useEffect(() => {
    const handleQuotaExceeded = () => setUseFallback(true);
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
  }, []);

  const handleFallbackNeeded = useCallback(() => {
    setUseFallback(true);
  }, []);

  return (
    <div className="border border-[#0B1929]/15 bg-[#FFFFFF]">
      {/* Barra superior do mapa com endereço e alternância Satélite / Mapa */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between px-5 py-4 bg-[#F8F6F1] border-b border-[#0B1929]/12">
        <div className="flex items-start gap-2.5 min-w-0">
          <MapPin
            className="w-4 h-4 text-[#C5A572] shrink-0 mt-1"
            strokeWidth={2}
            aria-hidden="true"
          />
          <p className="text-[14.5px] font-medium text-[#0B1929] leading-snug">
            {siteConfig.contact.address}
          </p>
        </div>

        {!useFallback && apiKey && (
          <div
            role="group"
            aria-label="Modo de visualização do mapa"
            className="inline-flex items-center self-start sm:self-auto border border-[#0B1929]/18 bg-[#FFFFFF] p-0.5 shrink-0"
          >
            <button
              type="button"
              onClick={() => setViewMode('hybrid')}
              aria-pressed={viewMode === 'hybrid'}
              className={`min-h-[36px] px-3.5 py-1.5 text-[13px] font-semibold whitespace-nowrap transition-colors ${
                viewMode === 'hybrid'
                  ? 'bg-[#0B1929] text-[#FFFFFF]'
                  : 'text-[#475569] hover:text-[#0B1929]'
              }`}
            >
              Satélite
            </button>
            <button
              type="button"
              onClick={() => setViewMode('roadmap')}
              aria-pressed={viewMode === 'roadmap'}
              className={`min-h-[36px] px-3.5 py-1.5 text-[13px] font-semibold whitespace-nowrap transition-colors ${
                viewMode === 'roadmap'
                  ? 'bg-[#0B1929] text-[#FFFFFF]'
                  : 'text-[#475569] hover:text-[#0B1929]'
              }`}
            >
              Mapa
            </button>
          </div>
        )}
      </div>

      {/* Área ampla do Mapa (altura explícita conforme CF2) */}
      <div className="h-[380px] sm:h-[440px] lg:h-[480px] w-full relative overflow-hidden">
        {!useFallback && apiKey ? (
          <APIProvider
            apiKey={apiKey}
            language="pt-BR"
            region="BR"
            libraries={['places', 'marker']}
          >
            <SatelliteMapCanvas
              viewMode={viewMode}
              onFallbackNeeded={handleFallbackNeeded}
            />
          </APIProvider>
        ) : (
          <LocationFallbackPanel />
        )}
      </div>

      {/* Faixa inferior sempre funcional — Botão "Como chegar" */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between px-5 py-4 bg-[#FFFFFF] border-t border-[#0B1929]/12">
        <p className="text-[14.5px] text-[#475569]">
          Trace sua rota a partir da sua localização pelo Google Maps.
        </p>
        <a
          href={siteConfig.location.directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackGenericEvent('directions_click')}
          className="inline-flex min-h-[48px] items-center justify-center gap-2 bg-[#0B1929] px-6 py-3 text-[14.5px] font-semibold tracking-[0.01em] text-[#FFFFFF] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#142C44]"
        >
          <Navigation className="w-4 h-4 text-[#C5A572]" strokeWidth={1.85} aria-hidden="true" />
          <span>Como chegar</span>
        </a>
      </div>
    </div>
  );
}
