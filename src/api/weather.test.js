import { buildUrl, getWeather } from "./weather.js";
import seoulFixture from "./__fixtures__/seoul.json";

describe("buildUrl test", () => {
  const url = new URL(buildUrl("Seoul"));
  it("unitGroup", () => {
    expect(url.searchParams.get("unitGroup")).toBe("metric");
  });
  it("lang", () => {
    expect(url.searchParams.get("lang")).toBe("ko");
  });
  it("hostname", () => {
    expect(url.hostname).toBe("weather.visualcrossing.com");
  });
  it("location", () => {
    expect(url.pathname).toContain("/Seoul/today");
  });
});

describe("getWeather", () => {
  const originalFetch = global.fetch;
  const fakeResponse = {
    ok: true,
    json: async () => seoulFixture,
    text: async () => "Bad API Request",
  };
  afterEach(() => {
    global.fetch = originalFetch;
  });

  it("res.ok -> true 검증", async () => {
    global.fetch = jest.fn().mockResolvedValue(fakeResponse);
    await expect(getWeather("Seoul")).resolves.toMatchObject({
      location: { name: "Seoul" },
    });
  });

  it("res.ok -> false 검증", async () => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: false,
      text: async () => "Bad API Request",
    });
    await expect(getWeather("Seoul")).rejects.toThrow("Bad API Request");
  });

  it("fetch 자체가 reject", async () => {
    // res.text() 처리
    global.fetch = jest.fn().mockRejectedValue(new Error("Failed to fetch"));
    await expect(getWeather("Seoul")).rejects.toThrow();
  });
});
