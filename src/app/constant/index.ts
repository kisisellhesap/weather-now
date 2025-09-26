import { InitialStateImperial } from "../types";

export const settingsUnits = [
  {
    category: "Temperature",
    units: [
      { label: "Celsius (*C)", value: "°C", selected: false },
      { label: "Fahrenheit (*F)", value: "°F", selected: false },
    ],
  },
  {
    category: "Wind Speed",
    units: [
      { label: "km/h", value: "km/h", selected: false },
      { label: "mph", value: "mph", selected: false },
    ],
  },
  {
    category: "Precipitation",
    units: [
      { label: "Millimeters (mm)", value: "mm", selected: false },
      { label: "Inches (in)", value: "in", selected: false },
    ],
  },
];

export const initialState: InitialStateImperial = {
  temperature: "°C",
  windspeed: "km/h",
  precipitation: "mm",
};
export const initialStateCity = {
  lat: 52.52,
  long: 13.41,
  name: "Berlin",
  country: "Germany",
};
