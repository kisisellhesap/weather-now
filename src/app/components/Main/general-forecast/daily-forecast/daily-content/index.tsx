import { useAppContext } from "@/app/context/AppContext";
import { getIcon } from "@/app/helper";
import { DailyType } from "@/app/types";
import Image from "next/image";
import React, { FC } from "react";

interface Props {
  item: DailyType;
}
const DailyContent: FC<Props> = ({ item }) => {
  const { imperial } = useAppContext();
  const img = getIcon(
    Array.isArray(item.weatherCode) ? item.weatherCode[0] : item.weatherCode
  );

  return (
    <div className="flex flex-col gap-3 items-center justify-between rounded-lg bg-Neutral-800 p-3 text-[.7rem]">
      <h2>{item.day}</h2>

      <Image src={img} alt="weather" width={50} height={50} />

      <div className="flex items-center justify-between gap-3 w-full">
        <span className="whitespace-nowrap flex items-start gap-[1px]">
          {item.temperatureMax}{" "}
          <span className="text-[.5rem]">{imperial.temperature}</span>
        </span>
        <span className="text-neutral-400  whitespace-nowrap flex items-start gap-[1px]">
          {item.temperatureMin}
          <span className="text-[.5rem]">{imperial.temperature}</span>
        </span>
      </div>
    </div>
  );
};

export default DailyContent;
