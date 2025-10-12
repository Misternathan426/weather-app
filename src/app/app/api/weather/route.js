import { NextResponse } from 'next/server';

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const q = searchParams.get('q');

  if (!q) {
    return NextResponse.json({ error: 'Missing city name' }, { status: 400 });
  }

  try {
    const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=1&language=en&format=json`;
    const geoRes = await fetch(geoUrl, { cache: 'no-store' });
    if (!geoRes.ok) throw new Error(`Geo fetch failed: ${geoRes.status}`);

    const geo = await geoRes.json();
    if (!geo.results?.length) throw new Error('City not found');

    const { latitude, longitude, name, country, timezone } = geo.results[0];

    const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code,wind_speed_10m&timezone=${encodeURIComponent(timezone)}`;
    const wRes = await fetch(weatherUrl, { cache: 'no-store' });
    if (!wRes.ok) throw new Error(`Weather fetch failed: ${wRes.status}`);

    const data = await wRes.json();

    return NextResponse.json({
      location: { name, country },
      current: data.current,
    });
  } catch (err) {
    console.error('Server error:', err);
    return NextResponse.json({ error: err.message || 'Server error' }, { status: 500 });
  }
}