import { useEffect, useState } from 'react';
import { TICKER, TickerBundle } from '../i18n/ticker';
import { LanguageCode } from '../types';

// Bishkek. Open-Meteo is free and needs no API key.
const WEATHER_URL =
  'https://api.open-meteo.com/v1/forecast?latitude=42.87&longitude=74.59' +
  '&current=temperature_2m,weather_code,wind_speed_10m&wind_speed_unit=ms&timezone=Asia%2FBishkek';
const WEATHER_REFRESH_MS = 30 * 60 * 1000;

interface Weather {
  temperature: number;
  code: number;
  wind: number;
}

type WeatherGroup = keyof TickerBundle['conditions'];

function weatherGroup(code: number): WeatherGroup {
  if (code === 0) return 'clear';
  if (code <= 2) return 'partly';
  if (code === 3) return 'cloudy';
  if (code === 45 || code === 48) return 'fog';
  if (code >= 51 && code <= 57) return 'drizzle';
  if ((code >= 61 && code <= 67) || (code >= 80 && code <= 82)) return 'rain';
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return 'snow';
  if (code >= 95) return 'storm';
  return 'cloudy';
}

const WEATHER_ICON: Record<WeatherGroup, string> = {
  clear: '☀️',
  partly: '⛅',
  cloudy: '☁️',
  fog: '🌫️',
  drizzle: '🌦️',
  rain: '🌧️',
  snow: '❄️',
  storm: '⛈️',
};

function useBishkekWeather() {
  const [weather, setWeather] = useState<Weather | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      try {
        const res = await fetch(WEATHER_URL);
        if (!res.ok) throw new Error(String(res.status));
        const data = await res.json();
        const c = data?.current;
        if (typeof c?.temperature_2m !== 'number') throw new Error('bad payload');
        if (!cancelled) {
          setWeather({ temperature: c.temperature_2m, code: c.weather_code, wind: c.wind_speed_10m });
          setFailed(false);
        }
      } catch {
        if (!cancelled) setFailed(true);
      }
    };
    load();
    const timer = window.setInterval(load, WEATHER_REFRESH_MS);
    return () => {
      cancelled = true;
      window.clearInterval(timer);
    };
  }, []);

  return { weather, failed };
}

export function NewsTicker({ language }: { language: LanguageCode }) {
  const tk = TICKER[language];
  const { weather, failed } = useBishkekWeather();

  let weatherText: string;
  if (weather) {
    const group = weatherGroup(weather.code);
    const temp = Math.round(weather.temperature);
    const sign = temp > 0 ? '+' : '';
    weatherText = `${WEATHER_ICON[group]} ${tk.weatherIn}: ${sign}${temp}°C, ${tk.conditions[group]}, ${tk.wind} ${Math.round(weather.wind)} ${tk.windUnit}`;
  } else {
    weatherText = `🌤️ ${tk.weatherIn}: ${failed ? tk.weatherUnavailable : tk.weatherLoading}`;
  }

  // The sequence is rendered twice so the -50% translate loops seamlessly.
  const sequence = (copy: number) => (
    <div className="flex shrink-0 items-center" aria-hidden={copy === 1 || undefined}>
      {tk.features.map((item) => (
        <span key={`${copy}-${item}`} className="flex items-center whitespace-nowrap">
          <span>{item}</span>
          <span className="mx-5 text-[#D4B475]">✦</span>
        </span>
      ))}
      <span className="whitespace-nowrap font-semibold text-[#F3E3BF]">{weatherText}</span>
      <span className="mx-5 text-[#D4B475]">✦</span>
    </div>
  );

  return (
    <div
      className="ticker relative overflow-hidden bg-[#1C1917] text-[11px] md:text-xs text-[#EFE8D8] h-8 flex items-center"
      role="marquee"
      aria-label={`${tk.features.join('. ')}. ${weatherText}`}
    >
      <div className="ticker-track flex w-max">
        {sequence(0)}
        {sequence(1)}
      </div>
    </div>
  );
}
