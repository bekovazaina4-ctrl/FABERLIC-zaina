import { ExternalLink, MapPin } from 'lucide-react';
import { LanguageCode } from '../types';

interface GoogleMapEmbedProps {
  language: LanguageCode;
  title?: string;
  addressLabel?: string;
  openInMapsLabel?: string;
}

const DEFAULT_ADDRESS_QUERY = '7 микрорайон, 53Б, Бишкек, Кыргызстан';
const DEFAULT_ADDRESS_DISPLAY = 'г. Бишкек, 7 мкр, дом 53 Б';

export function GoogleMapEmbed({
  language,
  title = 'Наш адрес на карте',
  addressLabel = DEFAULT_ADDRESS_DISPLAY,
  openInMapsLabel = 'Открыть в Google Картах',
}: GoogleMapEmbedProps) {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;
  const mapLang = language === 'ky' ? 'ru' : language;

  const params = new URLSearchParams({
    key: apiKey || '',
    q: DEFAULT_ADDRESS_QUERY,
    zoom: '17',
    language: mapLang,
    region: 'KG',
    solution_id: 'gmp_mcp_codeassist_v1_aistudio',
  });

  const embedUrl = `https://www.google.com/maps/embed/v1/place?${params.toString()}`;
  const externalMapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    DEFAULT_ADDRESS_QUERY
  )}`;

  return (
    <div className="border border-[#E6DEC8] bg-white overflow-hidden">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E6DEC8] bg-[#F5F0E8]/60 px-6 py-4">
        <div className="flex items-start sm:items-center gap-3">
          <MapPin className="h-5 w-5 shrink-0 text-[#9A732C] mt-0.5 sm:mt-0" />
          <div>
            <div className="text-xs font-medium text-[#57534E]">{title}</div>
            <div className="font-display text-xl font-semibold text-[#1C1917]">{addressLabel}</div>
          </div>
        </div>

        <a
          href={externalMapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-10 items-center gap-2 border border-[#1C1917] bg-white px-4 text-xs font-semibold text-[#1C1917] transition-colors hover:bg-[#1C1917] hover:text-white whitespace-nowrap shrink-0"
        >
          <span>{openInMapsLabel}</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>

      {apiKey ? (
        <div className="w-full h-[360px] md:h-[440px] min-h-[240px] bg-[#F5F0E8]">
          <iframe
            title={`Google Maps — ${addressLabel}`}
            src={embedUrl}
            className="h-full w-full min-h-[240px]"
            style={{ border: 0 }}
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
      ) : (
        <div className="flex h-[320px] flex-col items-center justify-center bg-[#F5F0E8] p-6 text-center">
          <MapPin className="h-6 w-6 text-[#9A732C]" />
          <p className="mt-3 font-display text-xl font-semibold text-[#1C1917]">{addressLabel}</p>
          <p className="mt-1 text-xs text-[#57534E]">
            API-ключ Google Maps не настроен в окружении (VITE_GOOGLE_MAPS_API_KEY).
          </p>
        </div>
      )}
    </div>
  );
}
