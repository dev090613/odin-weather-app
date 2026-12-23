const BASE_URL = "https://nominatim.openstreetmap.org/search";
const ALLOWED_ADDRESS_TYPES = new Set(["city", "province"]);

const cache = new Map();
export function clearGeocodeCache() {
  cache.clear();
}

async function searchPlace(q) {
  const params = new URLSearchParams({
    q,
    format: "jsonv2",
    limit: "5",
    "accept-language": "ko",
  });
  const res = await fetch(`${BASE_URL}?${params}`);
  if (!res.ok) throw new Error("지역 정보 요청 실패");
  const results = await res.json();
  if (!Array.isArray(results)) return null;
  return results.find((r) => ALLOWED_ADDRESS_TYPES.has(r.addresstype)) ?? null;
}

export async function geocode(query) {
  if (cache.has(query)) return cache.get(query);

  let found = await searchPlace(query);
  if (!found && !/[시도]$/.test(query)) {
    found = await searchPlace(`${query}시`);
  }
  if (!found) throw new Error("검색 결과가 없음");

  const place = {
    name: found.name,
    lat: Number(found.lat),
    lon: Number(found.lon),
  };
  cache.set(query, place);
  return place;
}
