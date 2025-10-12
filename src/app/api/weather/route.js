import { NextResponse } from 'next/server';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const city = searchParams.get('city');

  if (!city) {
    return NextResponse.json(
      { error: 'City parameter is required' },
      { status: 400 }
    );
  }

  try {
    const geoRes = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`
    );

    if (!geoRes.ok) {
      console.error('Geocoding response not ok:', geoRes.status);
      throw new Error('Failed to fetch city coordinates');
    }

    const geoData = await geoRes.json();

    if (!geoData.results || geoData.results.length === 0) {
      return NextResponse.json(
        { error: 'City not found' },
        { status: 404 }
      );
    }

    const { latitude, longitude, name, country, timezone } = geoData.results[0];

    
    const weatherRes = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code,wind_speed_10m,relative_humidity_2m&daily=temperature_2m_max,temperature_2m_min,weather_code&timezone=${encodeURIComponent(timezone)}`
    );

    if (!weatherRes.ok) {
      throw new Error('Failed to fetch weather data');
    }

    const weatherData = await weatherRes.json();

    return NextResponse.json({
      location: {
        name,
        country,
        latitude,
        longitude,
        timezone,
      },
      current: {
        temperature: weatherData.current.temperature_2m,
        windspeed: weatherData.current.wind_speed_10m,
        weather_code: weatherData.current.weather_code,
        humidity: weatherData.current.relative_humidity_2m,
        time: weatherData.current.time,
      },
      daily: weatherData.daily,
    });
  } catch (error) {
    console.error('Weather API error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch weather data' },
      { status: 500 }
    );
  }
}