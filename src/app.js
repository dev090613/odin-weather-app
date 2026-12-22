import { getWeather } from "./api/weather.js";
import { renderWeather } from "./ui/render.js";

export function initApp({ fetchWeather = getWeather } = {}) {
  const form = document.querySelector(".search-form");
  const input = document.querySelector(".search-input");
  const weatherContainer = document.querySelector("#app");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const location = input.value.trim();
    if (!location) return;
    const weather = await fetchWeather(location);
    renderWeather(weatherContainer, weather, "C");
  });
}
