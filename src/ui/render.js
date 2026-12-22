import { formatTemp } from "../utils/format";

export function renderWeather(container, weather, unit) {
  const p = document.createElement("p");
  p.textContent = formatTemp(weather.current.curTemp, unit);
  container.replaceChildren(p);
}
