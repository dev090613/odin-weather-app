/** @jest-environment jsdom */
import fs from "fs";
import path from "path";
import { parseWeather } from "./api/parse.js";
import seoulFixture from "./api/__fixtures__/seoul.json";
import { initApp } from "./app.js";

describe("", () => {
  const html = fs.readFileSync(
    path.resolve(__dirname, "../index.html"),
    "utf8",
  );
  beforeEach(() => {
    document.body.innerHTML = html;
  });

  it("검색 폼 제출 시 입력한 도시로 요청한다", async () => {
    const fetchWeather = jest
      .fn()
      .mockResolvedValue(parseWeather(seoulFixture));
    initApp({ fetchWeather });
    const input = document.querySelector(".search-input");
    input.value = "Seoul";
    document
      .querySelector(".search-form")
      .dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
    await new Promise((r) => setTimeout(r, 0));
    expect(fetchWeather).toHaveBeenCalledWith("Seoul");
  });

  it("빈 입력이면 요청하지 않는다", async () => {
    const fetchWeather = jest.fn();
    initApp({ fetchWeather });
    document.querySelector(".search-input").value = "   ";
    document
      .querySelector(".search-form")
      .dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
    await new Promise((r) => setTimeout(r, 0));
    expect(fetchWeather).not.toHaveBeenCalled();
  });

  it("성공하면 카드를 렌더링한다", async () => {
    const fetchWeather = jest
      .fn()
      .mockResolvedValue(parseWeather(seoulFixture));
    initApp({ fetchWeather });
    document.querySelector(".search-input").value = "Seoul";
    document
      .querySelector(".search-form")
      .dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
    await new Promise((r) => setTimeout(r, 0));
    expect(document.querySelector("#app .location").textContent).toBe("Seoul");
    expect(document.querySelector("#app .degrees").textContent).toBe("4.3°C");
  });
});

describe("에러 UI 연결", () => {
  it("요청이 실패하면 에러 메시지를 표시한다", async () => {
    const fetchWeather = jest
      .fn()
      .mockRejectedValue(new Error("Bad API Request"));
    initApp({ fetchWeather });
    document.querySelector(".search-input").value = "Seoul";
    document
      .querySelector(".search-form")
      .dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
    await new Promise((r) => setTimeout(r, 0));
    expect(document.querySelector(".error-msg").textContent).not.toBe("");
  });

  it("성공하면 이전 에러 메시지를 지운다", async () => {
    const fetchWeather = jest
      .fn()
      .mockResolvedValue(parseWeather(seoulFixture));
    initApp({ fetchWeather });
    document.querySelector(".error-msg").textContent = "이전 오류";
    document.querySelector(".search-input").value = "Seoul";
    document
      .querySelector(".search-form")
      .dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
    await new Promise((r) => setTimeout(r, 0));
    expect(document.querySelector(".error-msg").textContent).toBe("");
  });
});
