import { fetchWeatherApi } from "openmeteo";
import { InitialStateImperial } from "../types";

export const getCities = async (input: string) => {
  const url = `https://customer-geocoding-api.open-meteo.com/v1/search?apikey=&name=${input}&count=10&language=en&format=json`;
  const res = await fetch(url);
  const json = await res.json();

  return json.results;
};

export const getWeather = async (
  lat: number,
  long: number,
  imperial: InitialStateImperial
) => {
  const params = {
    latitude: lat,
    longitude: long,
    daily: ["weather_code", "temperature_2m_max", "temperature_2m_min"],

    hourly: "temperature_2m",
    current: [
      "temperature_2m",
      "relative_humidity_2m",
      "wind_speed_10m",
      "precipitation",
      "apparent_temperature",
      "weather_code",
    ],
    wind_speed_unit: imperial.windspeed === "km/h" ? "kmh" : "mph",
    temperature_unit: imperial.temperature === "°C" ? "celsius" : "fahrenheit",
    precipitation_unit: imperial.precipitation === "in" ? "inch" : "mm",
    timezone: "auto",
  };

  const url = "https://api.open-meteo.com/v1/forecast";

  const responses = await fetchWeatherApi(url, params);

  const response = responses[0];

  // Attributes for timezone and location
  const latitude = response.latitude();
  const longitude = response.longitude();
  const elevation = response.elevation();
  const timezone = response.timezone();
  const timezoneAbbreviation = response.timezoneAbbreviation();
  const utcOffsetSeconds = response.utcOffsetSeconds();

  const current = response.current()!;
  const hourly = response.hourly()!;
  const daily = response.daily()!;

  // Note: The order of weather variables in the URL query and the indices below need to match!
  const weatherData = {
    current: {
      time: new Date((Number(current.time()) + utcOffsetSeconds) * 1000),
      temperature_2m: current.variables(0)!.value(),
      precipitation: current.variables(1)!.value(),
      wind_speed_10m: current.variables(2)!.value(),
      relative_humidity_2m: current.variables(3)!.value(),
      apparent_temperature: current.variables(4)!.value(),
      weather_code: current.variables(5)!.value(),
    },
    hourly: {
      time: [
        ...Array(
          (Number(hourly.timeEnd()) - Number(hourly.time())) / hourly.interval()
        ),
      ].map(
        (_, i) =>
          new Date(
            (Number(hourly.time()) + i * hourly.interval() + utcOffsetSeconds) *
              1000
          )
      ),
      temperature_2m: hourly.variables(0)!.valuesArray(),
      weather_code: hourly.variables(1)!.valuesArray(),
    },
    daily: {
      time: [
        ...Array(
          (Number(daily.timeEnd()) - Number(daily.time())) / daily.interval()
        ),
      ].map(
        (_, i) =>
          new Date(
            (Number(daily.time()) + i * daily.interval() + utcOffsetSeconds) *
              1000
          )
      ),
      weather_code: daily.variables(0)!.valuesArray(),
      temperature_2m_max: daily.variables(1)!.valuesArray(),
      temperature_2m_min: daily.variables(2)!.valuesArray(),
    },
  };

  return weatherData;
};
