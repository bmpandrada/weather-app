"use client";

import { useCallback, useState } from "react";
import { RECENT_SEARCHES_LIMIT, RECENT_SEARCHES_STORAGE_KEY } from "@/utils/constants";

const readRecentSearches = (): string[] => {
  if (typeof window === "undefined") {
    return [];
  }

  const storedValue = window.localStorage.getItem(RECENT_SEARCHES_STORAGE_KEY);

  if (!storedValue) {
    return [];
  }

  try {
    const parsedValue: unknown = JSON.parse(storedValue);
    return Array.isArray(parsedValue) ? parsedValue.filter((item): item is string => typeof item === "string") : [];
  } catch {
    return [];
  }
};

export const useRecentSearches = () => {
  const [recentSearches, setRecentSearches] = useState<string[]>(() => readRecentSearches());

  const persistSearches = useCallback((searches: string[]) => {
    setRecentSearches(searches);
    window.localStorage.setItem(RECENT_SEARCHES_STORAGE_KEY, JSON.stringify(searches));
  }, []);

  const addRecentSearch = useCallback((city: string) => {
    const normalizedCity = city.trim();

    if (!normalizedCity) {
      return;
    }

    setRecentSearches((currentSearches) => {
      const nextSearches = [
        normalizedCity,
        ...currentSearches.filter((search) => search.toLowerCase() !== normalizedCity.toLowerCase()),
      ].slice(0, RECENT_SEARCHES_LIMIT);

      window.localStorage.setItem(RECENT_SEARCHES_STORAGE_KEY, JSON.stringify(nextSearches));
      return nextSearches;
    });
  }, []);

  const clearRecentSearches = useCallback(() => {
    persistSearches([]);
  }, [persistSearches]);

  return {
    recentSearches,
    addRecentSearch,
    clearRecentSearches,
  };
};
