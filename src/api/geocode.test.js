import { geocode, clearGeocodeCache } from "./geocode.js";

const originalFetch = global.fetch;
const fakeResults = [
  { name: "서울특별시", addresstype: "city", lat: "37.5666791", lon: "126.9782914" },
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
  expect(url.searchParams.get("limit")).toBe("5");
  expect(url.searchParams.get("accept-language")).toBe("ko");
});

it("허용된 결과 중 첫 번째에서 이름과 숫자 좌표를 추출한다", async () => {
  global.fetch = jest
    .fn()
    .mockResolvedValue({ ok: true, json: async () => fakeResults });
  await expect(geocode("서울")).resolves.toEqual({
    name: "서울특별시",
    lat: 37.5666791,
    lon: 126.9782914,
  });
});

it("앞선 결과가 카페·역 등 시/도가 아니어도 뒤의 city/province 결과를 고른다", async () => {
  global.fetch = jest.fn().mockResolvedValue({
    ok: true,
    json: async () => [
      { name: "안녕", category: "amenity", addresstype: "amenity", lat: "1", lon: "2" },
      { name: "안녕역", category: "railway", addresstype: "railway", lat: "3", lon: "4" },
      { name: "경기도", addresstype: "province", lat: "37.4", lon: "127.0" },
    ],
  });
  await expect(geocode("경기")).resolves.toEqual({
    name: "경기도",
    lat: 37.4,
    lon: 127.0,
  });
});

it("시/도 결과가 없으면 '시'를 붙여 한 번 더 검색한다", async () => {
  const fetchMock = jest
    .fn()
    .mockResolvedValueOnce({
      ok: true,
      json: async () => [
        { name: "수원", addresstype: "railway", lat: "1", lon: "2" },
      ],
    })
    .mockResolvedValueOnce({
      ok: true,
      json: async () => [
        { name: "수원시", addresstype: "city", lat: "37.26", lon: "127.03" },
      ],
    });
  global.fetch = fetchMock;

  await expect(geocode("수원")).resolves.toEqual({
    name: "수원시",
    lat: 37.26,
    lon: 127.03,
  });
  expect(fetchMock).toHaveBeenCalledTimes(2);
  const secondUrl = new URL(fetchMock.mock.calls[1][0]);
  expect(secondUrl.searchParams.get("q")).toBe("수원시");
});

it("카페·정류장 등 시/도가 아닌 결과만 있으면 예외를 던진다", async () => {
  global.fetch = jest.fn().mockResolvedValue({
    ok: true,
    json: async () => [
      { name: "안녕", addresstype: "amenity", lat: "52.03", lon: "47.78" },
      { name: "안녕", addresstype: "highway", lat: "35.0", lon: "129.0" },
    ],
  });
  await expect(geocode("안녕")).rejects.toThrow("검색 결과가 없음");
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
