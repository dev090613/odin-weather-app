import { parseWeather } from "./parse.js";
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

export async function getWeather(location) {
  const res = await fetch(buildUrl(location));
  if (!res.ok) {
    throw new Error(await res.text());
  }
  const data = await res.json();
  return parseWeather(data);
}
