import { useAppContext } from "@/app/context/AppContext";
import React, { Dispatch, FC, SetStateAction } from "react";
import Loader from "./loader";
import NotMatch from "./not-match";

interface Props {
  loading: boolean;
  cities: any[] | undefined;
  setInput: Dispatch<SetStateAction<string>>;
}
const SearchDropdown: FC<Props> = ({ loading, cities, setInput }) => {
  const { setCity } = useAppContext();
  return (
    <div className="absolute left-0  top-[45px] min-h-[45px] w-full rounded-md p-2 bg-Neutral-800 shadow-lg">
      <div className="flex flex-col gap-1">
        {loading ? (
          <Loader />
        ) : cities && !loading ? (
          cities.map((city, i) => (
            <div
              className="flex items-center justify-between gap-4 hover:bg-Neutral-700 p-2 rounded-md cursor-pointer"
              key={i}
              onClick={() => {
                const lat = city.latitude;
                const long = city.longitude;
                const name = city.name;
                const country = city.country;
                setInput(name);
                setCity({ lat, long, name, country });
              }}
            >
              <span>{city.name}</span>
              <span className="text-[.7rem] text-Neutral-300">
                {city.timezone}
              </span>
            </div>
          ))
        ) : (
          <NotMatch />
        )}
      </div>
    </div>
  );
};

export default SearchDropdown;
