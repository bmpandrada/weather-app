"use client";

import { AlertTriangle } from "lucide-react";
import { CurrentWeatherCard } from "@/components/CurrentWeatherCard";
import { ForecastList } from "@/components/ForecastList";
import { Header } from "@/components/Header";
import { RecentSearches } from "@/components/RecentSearches";
import { SearchForm } from "@/components/SearchForm";
import { WeatherSkeleton } from "@/components/WeatherSkeleton";
import { useRecentSearches } from "@/hooks/useRecentSearches";
import { useWeather } from "@/hooks/useWeather";
import { getWeatherErrorMessage } from "@/utils/errors";

const DEFAULT_CITY = "Manila";

export default function HomePage() {
  const { recentSearches, addRecentSearch, clearRecentSearches } = useRecentSearches();
  const {
    city,
    currentWeather,
    forecast,
    isLoading,
    error,
    searchCity,
  } = useWeather(DEFAULT_CITY, addRecentSearch);

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-7xl flex-col gap-8 px-4 py-6 sm:px-6 lg:px-8">
      <Header />

      <section className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="space-y-4">
          <SearchForm key={city} initialCity={city} isLoading={isLoading} onSearch={searchCity} />

          {error ? (
            <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-800 shadow-sm dark:border-red-900/60 dark:bg-red-950/50 dark:text-red-100">
              <div className="flex items-start gap-3">
                <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                <div>
                  <h2 className="font-semibold">Could not load weather</h2>
                  <p className="mt-1 text-sm leading-6">{getWeatherErrorMessage(error)}</p>
                </div>
              </div>
            </div>
          ) : null}

          {isLoading ? (
            <WeatherSkeleton />
          ) : currentWeather && forecast ? (
            <div className="grid gap-6 xl:grid-cols-[minmax(0,1.1fr)_minmax(22rem,0.9fr)]">
              <CurrentWeatherCard weather={currentWeather} />
              <ForecastList forecast={forecast} />
            </div>
          ) : null}
        </div>

        <RecentSearches
          searches={recentSearches}
          activeCity={city}
          onSelect={searchCity}
          onClear={clearRecentSearches}
        />
      </section>
    </main>
  );
}
