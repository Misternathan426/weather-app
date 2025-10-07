# WeatherNow

A modern **Weather App** built with **Next.js 14 + TailwindCSS** that shows real-time weather data using the **Open-Meteo API** - no API key required.

---

## Live Demo
[https://weather-app-puce-rho-78.vercel.app/](https://weather-app-puce-rho-78.vercel.app/)

---

## Features
- Search any city and get instant weather results 
- Real-time temperature, weather code, and wind speed
- Built with **Next.js App Router** and **Serverless API Routes** 
- Clean, responsive UI styled with TailwindCSS
- Deployed on **Vercel** (0 configuration required)

---

## Tech Stack
- **Frontend:** Next.js 14 (App Router), React
- **Styling:** Tailwind CSS
- **Backend:** Next.js API Route (serverless function)
- **API:** [Open-Meteo Weather API](https://open-meteo.com/en/docs)

---

## Project Structure
weather-app/
├─ app/
│   ├─ api/
│   │   └─ weather/
│   │       └─ route.js      # Serverless API logic
│   └─ page.jsx               # UI and weather display
├─ package.json
└─ tailwind.config.js