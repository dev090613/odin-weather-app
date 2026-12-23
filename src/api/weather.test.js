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

  it("한글 입력이면 지오코딩으로 좌표를 찾아 조회한다", async () => {
    const geocodeFn = jest.fn().mockResolvedValue({
      name: "서울특별시",
      lat: 37.5666791,
      lon: 126.9782914,
    });
    const fetchMock = jest.fn().mockResolvedValue(fakeResponse);
    global.fetch = fetchMock;

    const weather = await getWeather("서울", { geocodeFn });

    expect(geocodeFn).toHaveBeenCalledWith("서울");
    expect(fetchMock).toHaveBeenCalledWith(buildUrl("37.5666791,126.9782914"));
    expect(weather.location.name).toBe("서울특별시");
  });
  it("한글이 없으면 기존처럼 직접 조회한다", async () => {
    const geocodeFn = jest.fn();
    global.fetch = jest.fn().mockResolvedValue(fakeResponse);

    await getWeather("Seoul", { geocodeFn });

    expect(geocodeFn).not.toHaveBeenCalled();
  });
});
