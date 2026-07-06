"use client";

import { CloudSun, Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";

export function Header() {
  const { theme, mounted, toggleTheme } = useTheme();

  if (!mounted) {
    return null;
  }
  const isDark = theme === "dark";

  return (
    <header className='flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'>
      <div className='flex items-center gap-3'>
        <div className='flex h-11 w-11 items-center justify-center rounded-lg bg-sky-500 text-white shadow-lg shadow-sky-500/20'>
          <CloudSun className='h-6 w-6' aria-hidden='true' />
        </div>
        <div>
          <p className='text-sm font-semibold uppercase tracking-wide text-sky-700 dark:text-sky-300'>Weather App</p>
          <h1 className='text-2xl font-bold text-slate-950 dark:text-white sm:text-3xl'>Forecast at a glance</h1>
        </div>
      </div>

      <button type='button' onClick={toggleTheme} className='inline-flex w-fit items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-sky-300 hover:text-sky-700 focus:outline-none focus:ring-2 focus:ring-sky-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-sky-500' aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}>
        {isDark ? <Sun className='h-4 w-4' aria-hidden='true' /> : <Moon className='h-4 w-4' aria-hidden='true' />}
        {isDark ? "Light mode" : "Dark mode"}
      </button>
    </header>
  );
}
