const BASE_URL = "https://nominatim.openstreetmap.org/search";

const cache = new Map();
export function clearGeocodeCache() {
  cache.clear();
}

export async function geocode(query) {
  if (cache.has(query)) return cache.get(query);

  const params = new URLSearchParams({
    q: query,
    format: "jsonv2",
    limit: "1",
    "accept-language": "ko",
  });
  const res = await fetch(`${BASE_URL}?${params}`);
  if (!res.ok) throw new Error("지역 정보 요청 실패");
  const results = await res.json();
  if (results.length === 0) throw new Error("검색 결과가 없음");

  const first = results[0];
  const place = {
    name: first.name,
    lat: Number(first.lat),
    lon: Number(first.lon),
  };
  cache.set(query, place);
  return place;
}
