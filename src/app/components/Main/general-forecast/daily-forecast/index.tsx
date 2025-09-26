import { useAppContext } from "@/app/context/AppContext";
import moment from "moment";
import React from "react";
import DailyContent from "./daily-content";
import { DailyType } from "@/app/types";

const DailyForecast = () => {
  const { allWeather } = useAppContext();
  const timeDays = allWeather[0]?.daily.time;
  const temperatureMax = allWeather[0]?.daily.temperature_2m_max;
  const temperatureMin = allWeather[0]?.daily.temperature_2m_min;
  const weatherCode = allWeather[0]?.daily.weather_code;

  const temp: DailyType[] = timeDays?.map((t: any, i: number) => ({
    day: moment(t).format("dddd"),
    temperatureMax: temperatureMax?.[i].toFixed(0),
    temperatureMin: temperatureMin?.[i].toFixed(0),
    weatherCode: weatherCode?.[i],
  }));

  return (
    <div className="flex flex-col gap-5">
      <h2>Daily forecast</h2>

      <div className=" grid grid-cols-7 max-lg:grid-cols-5 max-md:grid-cols-3 gap-3 ">
        {temp?.map((item, i) => (
          <DailyContent key={i} item={item} />
        ))}
      </div>
    </div>
  );
};

export default DailyForecast;
