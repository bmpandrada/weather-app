"use client";

import { Clock, X } from "lucide-react";

type RecentSearchesProps = {
  searches: string[];
  activeCity: string;
  onSelect: (city: string) => void;
  onClear: () => void;
};

export function RecentSearches({ searches, activeCity, onSelect, onClear }: RecentSearchesProps) {
  return (
    <aside className="h-fit rounded-lg border border-white/70 bg-white/85 p-5 shadow-sm backdrop-blur dark:border-slate-700/80 dark:bg-slate-900/80">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Clock className="h-4 w-4 text-sky-600 dark:text-sky-300" aria-hidden="true" />
          <h2 className="font-bold text-slate-950 dark:text-white">Recent searches</h2>
        </div>
        {searches.length > 0 ? (
          <button
            type="button"
            onClick={onClear}
            className="rounded-md p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 focus:outline-none focus:ring-2 focus:ring-sky-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
            aria-label="Clear recent searches"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        ) : null}
      </div>

      {searches.length > 0 ? (
        <div className="mt-4 flex flex-wrap gap-2 lg:flex-col">
          {searches.map((search) => {
            const isActive = search.toLowerCase() === activeCity.toLowerCase();

            return (
              <button
                type="button"
                key={search}
                onClick={() => onSelect(search)}
                className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-left text-sm font-semibold text-slate-700 transition hover:border-sky-300 hover:text-sky-700 focus:outline-none focus:ring-2 focus:ring-sky-400 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200 dark:hover:border-sky-500"
                aria-current={isActive ? "true" : undefined}
              >
                {search}
              </button>
            );
          })}
        </div>
      ) : (
        <p className="mt-4 text-sm leading-6 text-slate-500 dark:text-slate-400">
          Search for Manila, Tokyo, London, New York, or any city to build this list.
        </p>
      )}
    </aside>
  );
}
