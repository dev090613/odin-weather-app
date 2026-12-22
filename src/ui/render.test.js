/** @jest-environment jsdom */
import seoulFixture from "../api/__fixtures__/seoul.json";
import { parseWeather } from "../api/parse.js";
import { renderWeather } from "./render.js";
import fs from "fs";
import path from "path";

const html = fs.readFileSync(
  path.resolve(__dirname, "../../index.html"),
  "utf8",
);
document.body.innerHTML = html;

it("템플릿을 복제해서 필드를 채운다", () => {
  const card = document.createElement("div");
  renderWeather(card, parseWeather(seoulFixture), "C");
  expect(card.querySelector(".location").textContent).toBe("Seoul");
  expect(card.querySelector(".condition").textContent).toBe("부분적으로 흐린");
  expect(card.querySelector(".degrees").textContent).toBe("4.3°C");
});

it("섭씨", () => {
  const card = document.createElement("div");
  renderWeather(card, parseWeather(seoulFixture), "C");
  expect(card.textContent).toContain("4.3°C");
});

it("화씨", () => {
  const card = document.createElement("div");
  renderWeather(card, parseWeather(seoulFixture), "F");
  expect(card.querySelector(".degrees").textContent).toBe("39.74°F");
});

it("두 번 렌더해도 하나만", () => {
  const card = document.createElement("div");
  renderWeather(card, parseWeather(seoulFixture), "F");
  renderWeather(card, parseWeather(seoulFixture), "C");
  expect(card.querySelectorAll(".weather-card").length).toBe(1);
});

it("details", () => {
  const card = document.createElement("div");
  renderWeather(card, parseWeather(seoulFixture), "C");
  expect(card.querySelector(".feels-like").textContent).toBe("1.8°C");
  expect(card.querySelector(".wind").textContent).toBe("10.2 km/h");
  expect(card.querySelector(".humidity").textContent).toBe("76.9%");
  expect(card.querySelector(".sunrise").textContent).toBe("07:40:47");
  expect(card.querySelector(".sunset").textContent).toBe("17:15:19");
});
