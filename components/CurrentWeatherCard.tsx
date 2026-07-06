import Image from "next/image";
import { Droplets, Eye, Gauge, MapPin, Thermometer, Wind } from "lucide-react";
import type { CurrentWeather } from "@/types/weather";
import { getWeatherIconUrl } from "@/services/weatherService";
import { formatVisibility, formatWindSpeed } from "@/utils/formatters";

type CurrentWeatherCardProps = {
  weather: CurrentWeather;
};

const stats = (weather: CurrentWeather) => [
  {
    label: "Feels like",
    value: `${weather.feelsLike}°C`,
    icon: Thermometer,
  },
  {
    label: "Humidity",
    value: `${weather.humidity}%`,
    icon: Droplets,
  },
  {
    label: "Wind speed",
    value: formatWindSpeed(weather.windSpeed),
    icon: Wind,
  },
  {
    label: "Pressure",
    value: `${weather.pressure} hPa`,
    icon: Gauge,
  },
  {
    label: "Visibility",
    value: formatVisibility(weather.visibility),
    icon: Eye,
  },
];

export function CurrentWeatherCard({ weather }: CurrentWeatherCardProps) {
  return (
    <article className="rounded-lg border border-white/70 bg-white/90 p-5 shadow-sm backdrop-blur dark:border-slate-700/80 dark:bg-slate-900/85 sm:p-6">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
            <MapPin className="h-4 w-4" aria-hidden="true" />
            <span className="text-sm font-medium">
              {weather.city}, {weather.country}
            </span>
          </div>
          <div className="mt-5 flex items-center gap-4">
            <Image
              src={getWeatherIconUrl(weather.iconCode)}
              alt={weather.description}
              width={96}
              height={96}
              className="h-20 w-20 rounded-lg bg-sky-50 dark:bg-slate-800 sm:h-24 sm:w-24"
              priority
            />
            <div>
              <p className="text-6xl font-bold tracking-tight text-slate-950 dark:text-white">{weather.temperature}°</p>
              <p className="mt-1 text-lg font-semibold capitalize text-slate-700 dark:text-slate-200">{weather.condition}</p>
              <p className="text-sm capitalize text-slate-500 dark:text-slate-400">{weather.description}</p>
            </div>
          </div>
        </div>
      </div>

      <dl className="mt-8 grid gap-3 sm:grid-cols-2">
        {stats(weather).map((stat) => {
          const Icon = stat.icon;

          return (
            <div key={stat.label} className="flex items-center gap-3 rounded-lg bg-slate-50 p-4 dark:bg-slate-800/80">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-sky-100 text-sky-700 dark:bg-sky-500/15 dark:text-sky-300">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">{stat.label}</dt>
                <dd className="text-base font-bold text-slate-950 dark:text-white">{stat.value}</dd>
              </div>
            </div>
          );
        })}
      </dl>
    </article>
  );
}
