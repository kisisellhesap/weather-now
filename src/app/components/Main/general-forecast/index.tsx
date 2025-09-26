"use client";
import React from "react";
import GeneralContent from "./general-content";
import { useAppContext } from "@/app/context/AppContext";
import moment from "moment";
import DailyForecast from "./daily-forecast";
import Image from "next/image";
import { getIcon } from "@/app/helper";

const GeneralForecast = () => {
  const { allWeather, imperial, city } = useAppContext();
  const data = allWeather[0]?.current;

  const temperature = data?.temperature_2m.toFixed(0);
  const feels_like = data?.apparent_temperature.toFixed(0);
  const humidity = data?.relative_humidity_2m.toFixed(0);
  const windSpeed = data?.wind_speed_10m.toFixed(0);
  const precipitation = data?.precipitation.toFixed(0);

  const img = getIcon(
    Array.isArray(data?.weather_code)
      ? data?.weather_code[0]
      : data?.weather_code
  );
  return (
    <div className="flex flex-col gap-5">
      <div className="bg-[url('/images/bg-today-large.svg')] h-[220px] bg-no-repeat bg-cover bg-center rounded-lg flex items-center justify-between gap-5 p-5">
        <div className="">
          <h2 className="text-3xl">
            {city.name}, <span>{city.country}</span>
          </h2>
          <p className="text-Neutral-200 text-sm">
            {data?.time
              ? moment(data.time).format("dddd, MMM D, YYYY HH:mm")
              : "N/A"}
          </p>
        </div>

        <div className="flex  items-center max-md:flex-col gap-2">
          <Image src={img} alt="weather" width={100} height={100} />
          <span className="font-bold text-6xl whitespace-nowrap flex items-start gap-[1px]">
            {temperature}{" "}
            <span className="text-[.9rem]">{imperial.temperature}</span>
          </span>
        </div>
      </div>

      <div className="grid grid-cols-4 max-md:grid-cols-2 gap-4">
        <GeneralContent
          title="Feels Like"
          value={feels_like}
          symbol={imperial.temperature}
        />
        <GeneralContent title="Humidity" value={humidity} symbol="%" />
        <GeneralContent
          title="Wind"
          value={windSpeed}
          symbol={imperial.windspeed}
        />
        <GeneralContent
          title="Precipitation"
          value={precipitation}
          symbol={imperial.precipitation}
        />
      </div>

      <DailyForecast />
    </div>
  );
};

export default GeneralForecast;
