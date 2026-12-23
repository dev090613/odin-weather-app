import { getWeather } from "./api/weather.js";
import { renderWeather } from "./ui/render.js";
import { getDayNight } from "./utils/format.js";

export function initApp({ fetchWeather = getWeather } = {}) {
  const form = document.querySelector(".search-form");
  const input = document.querySelector(".search-input");
  const weatherContainer = document.querySelector("#app");
  const errorMsg = document.querySelector(".error-msg");
  const loading = document.querySelector(".loading");
  const unitToggle = document.querySelector(".unit-toggle");
  let unit = "C";
  let currentWeather = null;

  function render() {
    if (!currentWeather) return;
    renderWeather(weatherContainer, currentWeather, unit);
  }

  unitToggle.addEventListener("click", () => {
    unit = unit === "C" ? "F" : "C";
    unitToggle.textContent = unit === "C" ? "°F" : "°C";
    render();
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const location = input.value.trim();
    input.value = "";
    search(location);
  });

  async function search(location) {
    location = location.trim();
    if (!location) return;

    loading.hidden = false;
    errorMsg.textContent = "";
    try {
      const weather = await fetchWeather(location);
      const period = getDayNight(
        weather.current.time,
        weather.today.sunrise,
        weather.today.sunset,
      );
      document.body.classList.toggle("is-night", period === "night");
      currentWeather = weather;
      render();
    } catch (err) {
      errorMsg.textContent =
        "날씨 정보를 불러오지 못했습니다. 도시 이름을 확인해 주세요.";
    } finally {
      loading.hidden = true;
    }
  }

  return { search };
}
