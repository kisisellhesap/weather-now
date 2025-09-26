"use client";

import React, { useEffect } from "react";
import SearchInput from "./search-input";
import GeneralForecast from "./general-forecast";
import { getWeather } from "@/app/api";
import { useAppContext } from "@/app/context/AppContext";
import moment from "moment";

const Main = () => {
  const { imperial, setAllWeather, allWeather, city, loading, setLoading } =
    useAppContext();
  const timeDays = allWeather[0]?.daily.time;
  const temperatureMax = allWeather[0]?.daily.temperature_2m_max;
  const temperatureMin = allWeather[0]?.daily.temperature_2m_min;
  const weatherCode = allWeather[0]?.daily.weather_code;

  const temp = timeDays?.map((t: any, i: number) => ({
    day: moment(t).format("dddd"),
    temperatureMax: temperatureMax?.[i].toFixed(0),
    temperatureMin: temperatureMin?.[i].toFixed(0),
    weatherCode: weatherCode?.[i],
  }));

  useEffect(() => {
    const getWet = async () => {
      setLoading(true);

      const weather = await getWeather(city.lat, city.long, imperial);

      setAllWeather([weather]);
      setLoading(false);
    };

    getWet();
  }, [city, imperial]);

  if (loading)
    return (
      <div className="h-[100%]  flex items-center justify-center">
        <div className="loader-2"></div>
      </div>
    );
  return (
    <div className="py-10 flex flex-col gap-10">
      <div className="flex flex-col gap-10 items-center text-sm">
        <h1 className="text-4xl leading-12 text-center font-bold">
          How's the sky looking today?
        </h1>
        <SearchInput />
      </div>

      <GeneralForecast />
    </div>
  );
};

export default Main;
