import { parseWeather } from "./parse.js";
import { geocode } from "./geocode.js";

const base =
  "https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline";
export function buildUrl(location) {
  const p = new URLSearchParams({
    unitGroup: "metric",
    lang: "ko",
    include: "days,current",
    contentType: "json",
    elements:
      "datetime,sunrise,sunset,temp,feelslike,conditions,icon,humidity,windspeed,winddir,precipprob,precip,windgust,tempmax,tempmin",
  });
  const path = base + "/" + encodeURIComponent(location) + "/today";
  return `${path}?${p.toString()}`;
}

export async function getWeather(location, { geocodeFn = geocode } = {}) {
  let query = location;
  let displayName = null;

  if (/[\uAC00-\uD7A3]/.test(location)) {
    const place = await geocodeFn(location);
    query = `${place.lat},${place.lon}`;
    displayName = place.name;
  }

  const res = await fetch(buildUrl(query));
  if (!res.ok) {
    throw new Error(await res.text());
  }
  const data = await res.json();
  const weather = parseWeather(data);
  if (displayName) weather.location.name = displayName;
  return weather;
}
