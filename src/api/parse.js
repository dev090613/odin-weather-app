export function parseWeather(apiResponse) {
  const { resolvedAddress } = apiResponse;
  const {
    temp: curTemp,
    feelslike,
    conditions: curConditions,
    icon: curIcon,
    precip,
    windgust,
    precipprob,
    humidity,
    windspeed,
    datetime: time,
  } = apiResponse.currentConditions;
  const {
    datetime,
    tempmax,
    tempmin,
    temp: dayTemp,
    conditions: dayConditions,
    icon: dayIcon,
    sunrise,
    sunset,
  } = apiResponse.days[0];

  return {
    location: { name: resolvedAddress },
    current: {
      feelslike,
      curTemp,
      curConditions,
      curIcon,
      precip,
      windgust,
      precipprob,
      humidity,
      windspeed,
      time,
    },
    today: {
      sunrise,
      sunset,
      datetime,
      tempmax,
      tempmin,
      dayTemp,
      dayConditions,
      dayIcon,
    },
  };
}
