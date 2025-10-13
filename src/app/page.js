'use client';

import { useState, useEffect } from 'react';

const weatherCodeToEmoji = {
  0: '☀️ Clear Sky',
  1: '🌤️ Mainly Clear',
  2: '⛅ Partly Cloudy',
  3: '☁️ Overcast',
  45: '🌫️ Fog',
  48: '🌫️ Depositing Rime Fog',
  51: '🌦️ Light Drizzle',
  53: '🌦️ Moderate Drizzle',
  55: '🌧️ Dense Drizzle',
  61: '🌧️ Slight Rain',
  63: '🌧️ Moderate Rain',
  65: '🌧️ Heavy Rain',
  71: '❄️ Slight Snow',
  73: '❄️ Moderate Snow',
  75: '❄️ Heavy Snow',
  80: '🌦️ Slight Rain Showers',
  81: '🌧️ Moderate Rain Showers',
  82: '🌧️ Violent Rain Showers',
  95: '⛈️ Thunderstorm',
  96: '⛈️ Thunderstorm with (Slight Hail)',
  99: '⛈️ Thunderstorm with (Heavy Hail)',
};

export default function Home() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [darkMode, setDarkMode] = useState(false);
  const [localTime, setLocalTime] = useState('');
  const [tempUnit, setTempUnit] = useState('C')

  useEffect(() => {
    const storedTheme = localStorage.getItem('theme');
    if (storedTheme) {
      setDarkMode(storedTheme === 'dark');
      document.documentElement.classList.toggle('dark', storedTheme === 'dark');
    } else {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      setDarkMode(prefersDark);
      document.documentElement.classList.toggle('dark', prefersDark);
    }
  }, []);

  const toggleTheme = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    document.documentElement.classList.toggle('dark', newMode);
    localStorage.setItem('theme', newMode ? 'dark' : 'light');
  }

  const fetchWeather = async (e) => {
    e.preventDefault();
    if (!city.trim()) return;

    setLoading(true);
    setError('');
    setWeather(null);

    try {
      const response = await fetch(`/api/weather?city=${encodeURIComponent(city)}`);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to fetch weather data');
      }

      setWeather(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!weather) return;

    const updateLocalTime = () => {
      const now = new Date();
      const options = {
        timeZone: weather.location.timezone,
        weekday: 'long',
        month: 'long',
        day: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
      };
      const formatter = new Intl.DateTimeFormat('en-US', options);
      setLocalTime(formatter.format(now));
    };

    updateLocalTime();
    const timer = setInterval(updateLocalTime, 1000);
    return () => clearInterval(timer);
  }, [weather]);

  const getBackground = () => {
    if (!weather) return darkMode ? 'from-gray-800 to-gray-900' : 'from-sky-400 via-blue-400 to-indigo-500';
    const code = weather.current.weather_code;
    if ([0, 1].includes(code)) return 'from-sky-400 to-yellow-400';
    if ([2, 3, 45, 48].includes(code)) return 'from-gray-400 to-gray-700';
    if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code)) return 'from-blue-500 to-indigo-700';
    if ([71, 73, 75].includes(code)) return 'from-blue-200 to-gray-400';
    if ([95, 96, 99].includes(code)) return 'from-purple-700 to-gray-900';
    return 'from-sky-500 to-gray-700';
  }

  const getWeatherGlow = (code) => {
    if ([0, 1].includes(code)) return 'hover:shadow-[0_4px_20px_rgba(255,223,0,0.4)]';
    if ([61, 63, 65, 80, 81, 82].includes(code)) return 'hover:shadow-[0_4px_20px_rgba(0,170,255,0.4)]';
    if ([45, 48, 3].includes(code)) return 'hover:shadow-[0_4px_20px_rgba(160,160,160,0.4)]';
    return 'hover:shadow-[0_4px_20px_rgba(255,255,255,0.15)]';
  }

  const convertTemp = (tempC) => {
    return tempUnit === 'C' ? tempC : (tempC * 9/5) + 32;
  }

  return (
    <main className={`min-h-screen bg-gradient-to-br ${getBackground()} w-full flex flex-col items-center justify-center py-10 px-4 transition-all duration-500 bg-animate`}>

      <div className="absolute top-5 right-5">
        <div onClick={toggleTheme}
        className={`w-16 h-8 flex items-center rounded-full p-1 cursor-pointer transition-all duration-300 ${darkMode ? 'bg-gray-700' : 'bg-yellow-300'}`}>
          <div className={`w-6 h-6 flex items-center justify-center rounded-full bg-white shadow-lg transform transition-all duration-500 ${darkMode ? 'translate-x-8 ring-2 ring-blue-500/60' : 'translate-x-0 ring-2 ring-yellow-400/60'}`}>
            <span className={`text-base transition-transform duration-500 ${darkMode ? 'rotate-180' : 'rotate-0'}`}>
              {darkMode ? '🌑' : '☀️'}
            </span>
          </div>
        </div>
      </div>

      <div className='flex items-center justify-center gap-3 mb-6'>
        <button onClick={() => setTempUnit('C')}
          className={`px-3 py-1 rounded-xl font-semibold ${tempUnit === 'C' ? 'bg-white/30 text-white shadow-md'
            : 'bg-white-10 text-white/60 hover:bg-white/20'
          }`}>
          °C
        </button>
        <button onClick={() => setTempUnit('F')}
          className={`px-3 py-1 rounded-xl font-semibold ${tempUnit === 'F' ? 'bg-white/30 text-white shadow-md'
            : 'bg-white-10 text-white/60 hover:bg-white/20'
          }`}>
          °F
        </button>
      </div>

      <div className="drop-shadow-lg dark:text-white">
        <h1 className="text-4xl font-bold mb-8">
          Weather Now
        </h1>

        <form onSubmit={fetchWeather} className="mb-6 flex gap-2">
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Enter city name..."
              className="flex-1 px-4 py-3 rounded-xl bg-white/20 text-white placeholder-white/70 outline-none focus:ring-2 focus:ring-white/60"
            />
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-3 bg-white/30 hover:bg-white/40 disabled:opacity-50 rounded-xl text-white font-semibold transition-all"
            >
              {loading ? '...' : 'Search'}
            </button>
        </form>

        {error && (
          <div className="mb-6 p-4 bg-red-500/20 border border-red-500/50 rounded-xl text-red-100">
            {error}
          </div>
        )}

        {weather && (
          <div className="mt-8">
            <div className="text-center">
              <h2 className="text-3xl font-semibold">
                {weather.location.name}, {weather.location.country}
              </h2>
              <p className="text-mb text-white/80 mb-3">{localTime}</p>
              <p className="text-white/80 text-lg opacity-80 mt-2">{weatherCodeToEmoji[weather.current.weather_code] || 'Unknown'}</p>
            </div>

            <div className="bg-white/10 rounded-xl p-6 border border-white/20">
              <p className="text-6xl font-bold mb-2">{Math.round(convertTemp(weather.current.temperature))}°{tempUnit}</p>
              <p className="text-lg text-white/80">Wind: {Math.round(weather.current.windspeed)} km/h</p>
              <p className="text-lg text-white/80">Humidity: {weather.current.humidity}%</p>
            </div>

            {weather.daily && (
              <div className='mt-8'>
                <h3 className='text-xl font-semibold mb-3 text-white/80'>7-day Forecast</h3>

                <div className='flex overflow-x-auto gap-3 md:grid-cols-7 md:overflow-visible'>
                  {weather.daily.time.slice(0, 7).map((day, index) => {
                    const date = new Date(day);
                    const dayName = date.toLocaleDateString(undefined, { weekday: 'short' });
                    const code = weather.daily.weather_code[index];
                    const max = Math.round(weather.daily.temperature_2m_max[index]);
                    const min = Math.round(weather.daily.temperature_2m_min[index]);

                    const emoji = {
                      0: '☀️',
                      1: '🌤️',
                      2: '⛅',
                      3: '☁️',
                      45: '🌫️',
                      48: '🌫️',
                      51: '🌦️',
                      53: '🌦️',
                      55: '🌧️',
                      61: '🌧️',
                      63: '🌧️',
                      65: '🌧️',
                      71: '❄️',
                      73: '❄️',
                      75: '❄️',
                      80: '🌦️',
                      81: '🌧️',
                      82: '🌧️',
                      95: '⛈️',
                      96: '⛈️',
                      99: '⛈️',
                    }[code] || '❓';

                    return (
                      <div key={index}
                        className={`min-w-[90px] md:min-w-0 flex-shrink-0 bg-white/10 dark:bg-black/30 rounded-xl p-3 border border-white/20 text-center backdrop-blur-sm
                          hover:scale-110 hover:bg-white/20 dark:hover:bg-black/40 hover:border-white/40 hover:shadow-lg transition-all duration-300 ease-out cursor-pointer ${getWeatherGlow(code)}`}>
                          <p className='text-sm text-white/70'>{dayName}</p>
                          <p className='text-2xl'>{emoji}</p>
                          <p className='text-sm text-white/70'>{Math.round(convertTemp(min))}°{tempUnit} / {Math.round(convertTemp(max))}°{tempUnit}</p>
                        </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}

          <p className="text-white/60 text-sm mt-8">
            Powered by Open-Meteo: by <a href="https://open-meteo.com/" target="_blank" rel="noopener noreferrer" className="underline hover:text-white">open-meteo.com</a>
          </p>
      </div>
    </main>
  );
}