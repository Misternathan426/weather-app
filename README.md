# Weather App
[![License: MIT](https://img.shield.io/badge/License-MIT-yellow.svg)](LICENSE)

A modern, full-screen **Next.js** weather application with a live local clock, dark mode, and a 7-day responsive forcast.
Powered by the **Open-Meteo API** and designed with **Tailwind CSS** for speed and elegance.

---

## Features

- 🌍 **Live weather data** using the Open-Meteo API  
- 🌈 **Dynamic gradient backgrounds** that adapt to weather conditions  
- 🌤️ **7-day forecast** with emojis and temperature ranges  
- 🌓 **Dark mode toggle** (animated switch with emoji inside)  
- 💨 Displays wind speed and other conditions in real time  
- 📱 **Fully responsive** design — works beautifully on mobile and desktop  
- ⚡ **Fast and lightweight** — built for performance
- 🌡️ **Temperature toggle (°C / °F )** across the app

---

## Getting Started

### 1. Install dependencies
```bash
npm install

3. Open [http://localhost:3000](http://localhost:3000) in your browser

---

## Tech Stack

- **Next.js 14** - React framework with App Router
- **Tailwind CSS** - Utility-first CSS framework
- **Open-Meteo API** - Free weather API (no API key required)
- **React Hooks** - for live time updates and unit toggling

---

## How it works

1. Enter a city name in the search bar
2. The app fetches coordinates using Open-Meteo's geocoding API
3. It retrieves current weather and a 7-day forecast from **Open-Meteo Forecast API**
4. The local clock auto-updates based on the city's timezone
5. Temperatures switch seamlessly between °C and °F

---

## Preview 
![Screen here](./public/weather-app-nathan.png)

## Live Demo
Coming soon on Vercel (automatic deployment from GitHub)

---

## Future Updates
- AI-generated weather summaries (e.g., "It's a perfect day for a walk in Tokyo")
- Weekly temperature trend chart using recharts
- Map view to visualize weather across nearby regions
- PWA Support -- installable on mobile and desktop
- Weather notifications for temperature changes or rain alerts
- Save favorite cities and quick switch between them
- Wind direction indicators with animated compass icons

Your feedback and ideas are welcome -- stay tuned for updates

---

## Developer
Nathan Joseph Azur
AI + Web Developer | Creator of Nathan.dev

"Code your vision. Build your future."

---

## License
This project is open source and free to use under the [MIT License](https://github.com/Misternathan426/weather-app/blob/main/LICENSE)