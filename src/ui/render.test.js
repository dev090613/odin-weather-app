/** @jest-environment jsdom */
import seoulFixture from "../api/__fixtures__/seoul.json";
import { parseWeather } from "../api/parse.js";
import { renderWeather } from "./render.js";

it("섭씨", () => {
  const div = document.createElement("div");
  renderWeather(div, parseWeather(seoulFixture), "C");
  expect(div.textContent).toContain("4.3°C");
});

it("화씨", () => {
  const div = document.createElement("div");
  renderWeather(div, parseWeather(seoulFixture), "F");
  expect(div.textContent).toContain("39.74°F");
});
