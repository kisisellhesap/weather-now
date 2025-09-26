export interface DropDownBtns {
  label: string;
  selected: boolean;
  value: string;
}
export interface InitialStateImperial {
  temperature: string;
  windspeed: string;
  precipitation: string;
  [key: string]: string;
}

export interface City {
  lat: number;
  long: number;
  name: string;
  country: string;
}

export interface DailyType {
  day: string[];
  temperatureMax: number[];
  temperatureMin: number[];
  weatherCode: number[];
}
