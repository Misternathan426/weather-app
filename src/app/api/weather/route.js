import { NextResponse } from 'next/server';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const city = searchParams.get('city');
  const lat = searchParams.get('lat');
  const lon = searchParams.get('lon');

  try {
    let latitude, longitude, name, country, timezone;

    if (lat && lon) {
      latitude = lat;
      longitude = lon;
      timezone = 'auto';
      name = "Unknown Location";
      country = "";

      try {
        // Try OpenStreetMap Nominatim first (more reliable for detailed address info)
        const osmRes = await fetch(
          `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json&accept-language=en`
        );

        if (osmRes.ok) {
          const osmData = await osmRes.json();
          if (osmData.address) {
            // Try different address components in order of preference
            name = osmData.address.city || 
                   osmData.address.town || 
                   osmData.address.village || 
                   osmData.address.municipality ||
                   osmData.address.county ||
                   osmData.address.state ||
                   osmData.display_name?.split(',')[0] ||
                   "Unknown Location";
            
            country = osmData.address.country || "";
            
            console.log('OSM geocoding result:', { name, country, address: osmData.address });
          }
        }

        // Fallback to Open-Meteo if OSM didn't work or gave poor results
        if (name === "Unknown Location") {
          const reverseGeoRes = await fetch(
            `https://geocoding-api.open-meteo.com/v1/reverse?latitude=${lat}&longitude=${lon}&language=en&format=json`
          );

          if(reverseGeoRes.ok) {
            const reverseGeoData = await reverseGeoRes.json();
            if (reverseGeoData.results && reverseGeoData.results.length > 0) {
              const place = reverseGeoData.results[0];
              name = place.name || name;
              country = place.country || country;
              
              console.log('Open-Meteo geocoding result:', { name, country });
            } 
          }
        }

        // If still unknown, try to extract from coordinates using a third service
        if (name === "Unknown Location") {
          try {
            const bigDataCloudRes = await fetch(
              `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=en`
            );
            
            if (bigDataCloudRes.ok) {
              const bigDataCloudData = await bigDataCloudRes.json();
              name = bigDataCloudData.city || 
                     bigDataCloudData.locality || 
                     bigDataCloudData.principalSubdivision ||
                     name;
              country = bigDataCloudData.countryName || country;
              
              console.log('BigDataCloud geocoding result:', { name, country });
            }
          } catch (bdcError) {
            console.error('BigDataCloud geocoding error:', bdcError);
          }
        }

      } catch (error) {
        console.error('Reverse geocoding error:', error);
      }
    } else if (city) {
      const geoRes = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`
      );

      if (!geoRes.ok) {
        throw new Error(`Geocoding fetch failed: ${geoRes.status}`);
      }

      const geoData = await geoRes.json();

      if (!geoData.results || geoData.results.length === 0) {
        return NextResponse.json({ error: 'City not found' }, { status: 404 });
      }

      const geo = geoData.results[0];
      latitude = geo.latitude;
      longitude = geo.longitude;
      name = geo.name;
      country = geo.country;
      timezone = geo.timezone;
    } else {
      return NextResponse.json(
        { error: 'City or coordinates parameter is required' },
        { status: 400 }
      );
    }

    const weatherRes = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code,wind_speed_10m,relative_humidity_2m&daily=temperature_2m_max,temperature_2m_min,weather_code&forecast_days=7&timezone=${timezone}`
    );

    if (!weatherRes.ok) {
      throw new Error('Failed to fetch weather data'); 
    }

    const weatherData = await weatherRes.json();

    return NextResponse.json({
      location: { name, country, latitude, longitude, timezone },
      current: {
        temperature: weatherData.current.temperature_2m,
        weather_code: weatherData.current.weather_code,
        windspeed: weatherData.current.wind_speed_10m,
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

  