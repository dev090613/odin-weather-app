import { formatTemp } from "../utils/format";

export function renderWeather(container, weather, unit) {
  const tpl = document.querySelector("#weather-card");
  const card = tpl.content.cloneNode(true);
  card.querySelector(".location").textContent = weather.location.name;
  card.querySelector(".degrees").textContent = formatTemp(
    weather.current.curTemp,
    unit,
  );
  card.querySelector(".condition").textContent = weather.current.curConditions;
  card.querySelector(".feels-like").textContent = formatTemp(
    weather.current.feelslike,
    unit,
  );
  card.querySelector(".wind").textContent = `${weather.current.windspeed} km/h`;
  card.querySelector(".humidity").textContent = `${weather.current.humidity}%`;
  card.querySelector(".sunrise").textContent = weather.today.sunrise;
  card.querySelector(".sunset").textContent = weather.today.sunset;

  container.replaceChildren(card);
}
