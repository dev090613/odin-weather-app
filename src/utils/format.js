export function celsiusToFahrenheit(c) {
  return (c * 9) / 5 + 32;
}

export function formatTemp(celsius, unit) {
  if (celsius === null) return "-";
  const value = unit === "F" ? celsiusToFahrenheit(celsius) : celsius;

  return `${value}°${unit}`;
}

export function getDayNight(currentTime, sunrise, sunset) {
  if (currentTime < sunrise || currentTime >= sunset) return "night";
  return "day";
}
