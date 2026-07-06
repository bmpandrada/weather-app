export type TemperatureUnit = "metric";

export type CurrentWeather = {
  city: string;
  country: string;
  temperature: number;
  feelsLike: number;
  condition: string;
  description: string;
  iconCode: string;
  humidity: number;
  windSpeed: number;
  pressure: number;
  visibility: number;
};

export type ForecastDay = {
  date: string;
  iconCode: string;
  condition: string;
  minTemperature: number;
  maxTemperature: number;
};

export type WeatherBundle = {
  current: CurrentWeather;
  forecast: ForecastDay[];
};

export type OpenWeatherErrorResponse = {
  cod?: string | number;
  message?: string;
};

export type OpenWeatherCurrentResponse = {
  name: string;
  visibility: number;
  sys: {
    country: string;
  };
  main: {
    temp: number;
    feels_like: number;
    humidity: number;
    pressure: number;
  };
  wind: {
    speed: number;
  };
  weather: Array<{
    main: string;
    description: string;
    icon: string;
  }>;
};

export type OpenWeatherForecastResponse = {
  list: Array<{
    dt_txt: string;
    main: {
      temp_min: number;
      temp_max: number;
    };
    weather: Array<{
      main: string;
      icon: string;
    }>;
  }>;
};
