"use client";

import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchWeatherByCity } from "@/services/weatherService";

export const useWeather = (defaultCity: string, onSuccessfulSearch: (city: string) => void) => {
  const [city, setCity] = useState(defaultCity);

  const query = useQuery({
    queryKey: ["weather", city],
    queryFn: () => fetchWeatherByCity(city),
    staleTime: 1000 * 60 * 10,
    retry: 1,
  });
  const currentCity = query.data?.current.city;

  useEffect(() => {
    if (currentCity) {
      onSuccessfulSearch(currentCity);
    }
  }, [currentCity, onSuccessfulSearch]);

  const searchCity = (nextCity: string) => {
    const normalizedCity = nextCity.trim();

    if (normalizedCity.length === 0) {
      return;
    }

    setCity(normalizedCity);
  };

  return {
    city,
    currentWeather: query.data?.current,
    forecast: query.data?.forecast,
    isLoading: query.isPending || query.isFetching,
    error: query.error,
    searchCity,
  };
};
