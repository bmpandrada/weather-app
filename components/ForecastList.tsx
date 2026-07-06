import Image from "next/image";
import type { ForecastDay } from "@/types/weather";
import { getWeatherIconUrl } from "@/services/weatherService";
import { formatDate } from "@/utils/formatters";

type ForecastListProps = {
  forecast: ForecastDay[];
};

export function ForecastList({ forecast }: ForecastListProps) {
  return (
    <section className="rounded-lg border border-white/70 bg-white/90 p-5 shadow-sm backdrop-blur dark:border-slate-700/80 dark:bg-slate-900/85 sm:p-6">
      <div className="mb-5">
        <h2 className="text-xl font-bold text-slate-950 dark:text-white">5-day forecast</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">Daily minimums and maximums</p>
      </div>

      <div className="space-y-3">
        {forecast.map((day) => (
          <article key={day.date} className="flex items-center justify-between gap-4 rounded-lg bg-slate-50 p-3 dark:bg-slate-800/80">
            <div className="flex min-w-0 items-center gap-3">
              <Image
                src={getWeatherIconUrl(day.iconCode)}
                alt={day.condition}
                width={56}
                height={56}
                className="h-12 w-12 rounded-lg bg-white dark:bg-slate-900"
              />
              <div className="min-w-0">
                <h3 className="truncate font-semibold text-slate-950 dark:text-white">{formatDate(day.date)}</h3>
                <p className="truncate text-sm text-slate-500 dark:text-slate-400">{day.condition}</p>
              </div>
            </div>
            <div className="shrink-0 text-right">
              <p className="text-sm font-semibold text-slate-950 dark:text-white">
                {day.maxTemperature}° <span className="text-slate-400">/</span> {day.minTemperature}°
              </p>
              <p className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">max / min</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
