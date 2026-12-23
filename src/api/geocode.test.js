import { geocode, clearGeocodeCache } from "./geocode.js";

const originalFetch = global.fetch;
const fakeResults = [
  { name: "서울특별시", lat: "37.5666791", lon: "126.9782914" },
];

beforeEach(() => {
  clearGeocodeCache();
});

afterEach(() => {
  global.fetch = originalFetch;
});

it("한국어 검색어를 Nominatim URL 파라미터로 본다", async () => {
  global.fetch = jest
    .fn()
    .mockResolvedValue({ ok: true, json: async () => fakeResults });
  await geocode("서울");
  const url = new URL(global.fetch.mock.calls[0][0]);
  expect(url.searchParams.get("q")).toBe("서울");
  expect(url.searchParams.get("format")).toBe("jsonv2");
  expect(url.searchParams.get("limit")).toBe("1");
  expect(url.searchParams.get("accept-language")).toBe("ko");
});

it("첫 번째 결과에서 이름과 숫자 좌표를 추출한다", async () => {
  global.fetch = jest
    .fn()
    .mockResolvedValue({ ok: true, json: async () => fakeResults });
  await expect(geocode("서울")).resolves.toEqual({
    name: "서울특별시",
    lat: 37.5666791,
    lon: 126.9782914,
  });
});

it("HTTP 오류면 예외를 던진다", async () => {
  global.fetch = jest.fn().mockResolvedValue({ ok: false, status: 400 });
  await expect(geocode("서울")).rejects.toThrow("요청 실패");
});

it("검색 결과가 비어 있으면 예외를 던진다", async () => {
  global.fetch = jest
    .fn()
    .mockResolvedValue({ ok: true, json: async () => [] });
  await expect(geocode("없는곳xyz")).rejects.toThrow();
});

it("같은 검색어는 캐시를 사용해 한 번만 요청한다", async () => {
  const fetchMock = jest
    .fn()
    .mockResolvedValue({ ok: true, json: async () => fakeResults });
  global.fetch = fetchMock;
  await geocode("부산");
  await geocode("부산");
  expect(fetchMock).toHaveBeenCalledTimes(1);
});
