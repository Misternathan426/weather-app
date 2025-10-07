'use client';
import { useState } from 'react';

const codeToEmoji = (code) => {

  const map = {
    0: '☀️ Clear',
    1: '🌤️ Mostly clear',
    2: '⛅ Partly cloudy',
    3: '☁️ Overcast',
    45: '🌫️ Fog',
    48: '🌫️ Depositing rime fog',
    51: '🌦️ Drizzle (light)',
    53: '🌦️ Drizzle (mod.)',
    55: '🌧️ Drizzle (dense)',
    61: '🌧️ Rain (light)',
    63: '🌧️ Rain (mod.)',
    65: '🌧️🌧️ Rain (heavy)',
    71: '❄️ Snow (light)',
    73: '❄️ Snow (mod.)',
    75: '❄️❄️ Snow (heavy)',
    80: '🌦️ Showers (light)',
    81: '🌧️ Showers (mod.)',
    82: '🌧️ Showers (violent)',
    95: '⛈️ Thunderstorm',
    96: '⛈️ Thunderstorm with hail',
    99: '⛈️ Severe hail'
  };
  return map[code] || `Code ${code}`;
};

export default function HomePage() {
  const [q, setQ] = useState('');
  const [loading, setLoading] = useState(false);
  const [res, setRes] = useState(null);
  const [err, setErr] = useState('');

  const onSubmit = async (e) => {
    e.preventDefault();
    setErr('');
    setRes(null);
    if (!q.trim()) return setErr('Type a city name.');
    setLoading(true);
    try {
      const r = await fetch(`/app/api/weather?q=${encodeURIComponent(q.trim())}`);
      const json = await r.json();
      if (!r.ok) throw new Error(json.error || 'Failed to fetch');
      setRes(json);
    } catch (e) {
      setErr(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className='min-h-screen flex item-start justify-center p-6 bg-slate-950 text-slate-100'>
      <div className='w-full max-w-xl'>
        <h1 className='text-3xl font-semibold mb-4'>WeatherNow</h1>
        <form onSubmit={onSubmit} className='flex gap-2 mb-4'>
          <input value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder='Search city... (e.g., Toronto)' 
            className='flex-1 rounded-md px-3 py-2 bg-slate-800 border border-slate-700 outline-none' />
            <button disabled={loading}
            className='rounded-md px-4 py-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60'>
              {loading ? 'Searching...' : 'Get Weather'}
            </button>
        </form>

        {loading && (
          <div className='text-slate-400 animate-pulse mb-4'>Fetching weather data...</div>
        )}

        {err && (
          <div className='mb-3 rounded-md border border-red-500/50 bg-red-900/30 p-3 text-red-200'>{err}</div>
        )}

        {res && (
          <div className='rounded-lg border border-slate-800 bg-slate-900 p-4'>
            <div className='text-sm text-slate-400 mb-1'>
              {res.location.name}, {res.location.country}
            </div>
            <div className='text-4xl font-bold'>
              {Math.round(res.current.temperature_2m)}°C
            </div>
            <div className='mt-1 text-lg'>
              {codeToEmoji(res.current.weather_code)}
            </div>
            <div className='mt-2 text-sm text-slate-400'>
              Wind: {Math.round(res.current.wind_speed_10m)} km/h
            </div>
          </div>
        )}

        <p className='mt-6 text-xs text-slate-500'>
          Powered by Open-Meteo • Built with Next.js + Tailwind.
        </p>
      </div>
    </main>
  );
}