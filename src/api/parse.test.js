import seoulFixture from "./__fixtures__/seoul.json";
import { parseWeather } from "./parse.js";

const weather = parseWeather(seoulFixture);

describe("현재 기상 정보", () => {
  it("지역", () => {
    expect(weather.location.name).toBe("Seoul");
  });
  it("현재 기온", () => {
    expect(weather.current.curTemp).toBe(4.3);
  });
  it("체감 온도", () => {
    expect(weather.current.feelslike).toBe(1.8);
  });
  it("현재 날씨", () => {
    expect(weather.current.curConditions).toBe("부분적으로 흐린");
  });
  it("icon", () => {
    expect(weather.current.curIcon).toBe("partly-cloudy-day");
  });
  it("time", () => {
    expect(weather.current.time).toBe("10:00:00");
  });
});

describe("오늘 기상 정보", () => {
  it("오늘", () => {
    expect(weather.today.datetime).toBe("2026-12-17");
  });
  it("최대 기온", () => {
    expect(weather.today.tempmax).toBe(5.9);
  });
  it("최저 기온", () => {
    expect(weather.today.tempmin).toBe(3.7);
  });
  it("평균 기온", () => {
    expect(weather.today.dayTemp).toBe(4.7);
  });
  it("오늘 날씨", () => {
    expect(weather.today.dayConditions).toBe("비, 흐린");
  });
  it("icon", () => {
    expect(weather.today.dayIcon).toBe("rain");
  });
  it("sunrise", () => {
    expect(weather.today.sunrise).toBe("07:40:47");
  });
  it("sunset", () => {
    expect(weather.today.sunset).toBe("17:15:19");
  });
});
describe("null 보존, 엣지케이스", () => {
  it("precip", () => {
    expect(weather.current.precip).toBeNull();
  });
  it("windgust", () => {
    expect(weather.current.windgust).toBeNull();
  });
  it("precipprob", () => {
    expect(weather.current.precipprob).toBe(0);
  });
  it("humidity", () => {
    expect(weather.current.humidity).toBe(76.9);
  });
  it("windspeed", () => {
    expect(weather.current.windspeed).toBe(10.2);
  });
});
