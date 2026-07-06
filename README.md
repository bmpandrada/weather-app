# Weather App Challenge

A modern, responsive weather application built with Next.js 16, React 19, TypeScript, Tailwind CSS, TanStack Query, and Axios.

## Features

- Search weather by city name
- Current weather details: temperature, condition, icon, feels like, humidity, wind speed, pressure, visibility, city, and country
- 5-day forecast with date, icon, minimum temperature, and maximum temperature
- Recent searches stored in Local Storage
- Loading skeletons while requests are in flight
- Friendly error messages for invalid cities, API failures, and network issues
- Light and dark themes with persisted preference
- Responsive layout for mobile, tablet, and desktop

## Tech Stack

- Next.js 16 App Router
- React 19
- TypeScript strict mode
- Tailwind CSS
- TanStack Query
- Axios
- OpenWeatherMap API

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Create a local environment file:

```bash
cp .env.example .env.local
```

3. Add your OpenWeatherMap API key to `.env.local`:

```bash
NEXT_PUBLIC_OPENWEATHER_API_KEY=your_openweathermap_api_key_here
```

4. Run the development server:

```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```text
app/
components/
hooks/
services/
types/
utils/
public/
```

## Scripts

```bash
npm run dev
npm run build
npm run lint
npm run start
```

## Notes

- Axios is isolated to `services/weatherService.ts`.
- TanStack Query handles all weather API requests through `hooks/useWeather.ts`.
- Recent searches and theme preference are persisted with browser Local Storage.
- The API key uses `NEXT_PUBLIC_OPENWEATHER_API_KEY` because the app calls OpenWeatherMap from the browser.
# weather-app
# weather-app
