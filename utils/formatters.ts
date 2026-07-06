export const formatDate = (dateValue: string) =>
  new Intl.DateTimeFormat("en", {
    weekday: "short",
    month: "short",
    day: "numeric",
  }).format(new Date(`${dateValue}T12:00:00`));

export const formatVisibility = (meters: number) => `${(meters / 1000).toFixed(1)} km`;

export const formatWindSpeed = (metersPerSecond: number) => `${metersPerSecond.toFixed(1)} m/s`;
