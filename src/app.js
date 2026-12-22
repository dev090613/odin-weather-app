import { getWeather } from "./api/weather.js";
import { renderWeather } from "./ui/render.js";

export function initApp({ fetchWeather = getWeather } = {}) {
  const form = document.querySelector(".search-form");
  const input = document.querySelector(".search-input");
  const weatherContainer = document.querySelector("#app");
  const errorMsg = document.querySelector(".error-msg");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const location = input.value.trim();
    if (!location) return;

    try {
      const weather = await fetchWeather(location);
      errorMsg.textContent = "";
      renderWeather(weatherContainer, weather, "C");
    } catch (err) {
      errorMsg.textContent =
        "날씨 정보를 불러오지 못했습니다. 도시 이름을 확인해 주세요.";
    }
  });
}
