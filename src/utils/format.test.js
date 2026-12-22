import { celsiusToFahrenheit, formatTemp } from "./format.js";

describe("celsiusToFahrenheit", () => {
  it("0도 -> 32화씨", () => {
    expect(celsiusToFahrenheit(0)).toBeCloseTo(32);
  });
  it("100도 -> 212화씨", () => {
    expect(celsiusToFahrenheit(100)).toBeCloseTo(212);
  });
  it("-40도 -> -40화씨", () => {
    expect(celsiusToFahrenheit(-40)).toBeCloseTo(-40);
  });
});

describe("formatTemp", () => {
  it("섭씨 값은 그대로 표시", () => {
    expect(formatTemp(4.3, "C")).toBe("4.3°C");
  });

  it("화씨로 변환해서 표시", () => {
    expect(formatTemp(0, "F")).toBe("32°F");
  });

  it("null이면 '-'을 반환", () => {
    expect(formatTemp(null, "C")).toBe("-");
  });
});
