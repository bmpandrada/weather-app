"use client";

import { FormEvent, useState } from "react";
import { Search } from "lucide-react";

type SearchFormProps = {
  initialCity: string;
  isLoading: boolean;
  onSearch: (city: string) => void;
};

export function SearchForm({ initialCity, isLoading, onSearch }: SearchFormProps) {
  const [city, setCity] = useState(initialCity);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSearch(city);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-3 rounded-lg border border-white/70 bg-white/85 p-3 shadow-sm backdrop-blur dark:border-slate-700/80 dark:bg-slate-900/80 sm:flex-row"
    >
      <label className="sr-only" htmlFor="city-search">
        Search city
      </label>
      <div className="relative flex-1">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" aria-hidden="true" />
        <input
          id="city-search"
          type="search"
          value={city}
          onChange={(event) => setCity(event.target.value)}
          placeholder="Search city, e.g. Tokyo"
          className="h-12 w-full rounded-lg border border-slate-200 bg-white pl-10 pr-4 text-base text-slate-950 outline-none transition placeholder:text-slate-400 focus:border-sky-400 focus:ring-2 focus:ring-sky-100 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:border-sky-500 dark:focus:ring-sky-500/20"
        />
      </div>
      <button
        type="submit"
        disabled={isLoading || city.trim().length === 0}
        className="h-12 rounded-lg bg-sky-600 px-6 text-sm font-bold text-white shadow-sm transition hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-sky-400 disabled:cursor-not-allowed disabled:bg-slate-300 dark:disabled:bg-slate-700"
      >
        {isLoading ? "Loading..." : "Search"}
      </button>
    </form>
  );
}
