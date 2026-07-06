import axios, { AxiosError } from "axios";
import type { CurrentWeather, ForecastDay, OpenWeatherCurrentResponse, OpenWeatherErrorResponse, OpenWeatherForecastResponse, WeatherBundle } from "@/types/weather";

const OPEN_WEATHER_BASE_URL = "https://api.openweathermap.org/data/2.5";
const OPEN_WEATHER_ICON_URL = "https://openweathermap.org/img/wn";

const apiKey = process.env.NEXT_PUBLIC_OPENWEATHER_API_KEY;

const weatherClient = axios.create({
  baseURL: OPEN_WEATHER_BASE_URL,
  timeout: 10000,
});

const getApiKey = () => {
  if (!apiKey) {
    throw new Error("Missing NEXT_PUBLIC_OPENWEATHER_API_KEY. Add it to .env.local and restart the dev server.");
  }

  return apiKey;
};

const firstWeather = <T extends { weather: Array<{ main: string; icon: string; description?: string }> }>(payload: T) =>
  payload.weather[0] ?? {
    main: "Unknown",
    description: "Weather details unavailable",
    icon: "01d",
  };

export const getWeatherIconUrl = (iconCode: string) => `${OPEN_WEATHER_ICON_URL}/${iconCode}@2x.png`;

const mapCurrentWeather = (payload: OpenWeatherCurrentResponse): CurrentWeather => {
  const weather = firstWeather(payload);

  return {
    city: payload.name,
    country: payload.sys.country,
    temperature: Math.round(payload.main.temp),
    feelsLike: Math.round(payload.main.feels_like),
    condition: weather.main,
    description: weather.description ?? weather.main,
    iconCode: weather.icon,
    humidity: payload.main.humidity,
    windSpeed: payload.wind.speed,
    pressure: payload.main.pressure,
    visibility: payload.visibility,
  };
};

const mapForecast = (payload: OpenWeatherForecastResponse): ForecastDay[] => {
  const days = new Map<string, ForecastDay>();

  payload.list.forEach(entry => {
    const [date] = entry.dt_txt.split(" ");
    const weather = firstWeather(entry);
    const existing = days.get(date);

    if (!existing) {
      days.set(date, {
        date,
        iconCode: weather.icon,
        condition: weather.main,
        minTemperature: Math.round(entry.main.temp_min),
        maxTemperature: Math.round(entry.main.temp_max),
      });
      return;
    }

    days.set(date, {
      ...existing,
      minTemperature: Math.min(existing.minTemperature, Math.round(entry.main.temp_min)),
      maxTemperature: Math.max(existing.maxTemperature, Math.round(entry.main.temp_max)),
      iconCode: entry.dt_txt.includes("12:00:00") ? weather.icon : existing.iconCode,
      condition: entry.dt_txt.includes("12:00:00") ? weather.main : existing.condition,
    });
  });

  return Array.from(days.values()).slice(0, 5);
};

export const fetchWeatherByCity = async (city: string): Promise<WeatherBundle> => {
  const trimmedCity = city.trim();
  const key = getApiKey();

  try {
    const [currentResponse, forecastResponse] = await Promise.all([
      weatherClient.get<OpenWeatherCurrentResponse>("/weather", {
        params: {
          q: trimmedCity,
          appid: key,
          units: "metric",
        },
      }),
      weatherClient.get<OpenWeatherForecastResponse>("/forecast", {
        params: {
          q: trimmedCity,
          appid: key,
          units: "metric",
        },
      }),
    ]);

    return {
      current: mapCurrentWeather(currentResponse.data),
      forecast: mapForecast(forecastResponse.data),
    };
  } catch (error) {
    if (axios.isAxiosError<OpenWeatherErrorResponse>(error)) {
      throw normalizeWeatherError(error);
    }

    throw error;
  }
};

const normalizeWeatherError = (error: AxiosError<OpenWeatherErrorResponse>) => {
  const status = error.response?.status;
  const apiMessage = error.response?.data?.message;

  if (status === 404) {
    return new Error("City not found. Check the spelling and try another search.");
  }

  if (status === 401) {
    return new Error("The weather API key is missing or invalid.");
  }

  if (apiMessage) {
    return new Error(apiMessage);
  }

  if (error.code === "ECONNABORTED") {
    return new Error("The weather service took too long to respond. Please try again.");
  }

  return new Error("A network error prevented the weather request from completing.");
};
