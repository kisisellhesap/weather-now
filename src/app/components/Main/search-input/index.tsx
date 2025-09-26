"use client";
import React, { ChangeEvent, useEffect, useRef, useState } from "react";
import { IoSearch } from "react-icons/io5";
import SearchDropdown from "./search-dropdown";
import { getCities } from "@/app/api";
import { useAppContext } from "@/app/context/AppContext";

const SearchInput = () => {
  const [active, setActive] = useState<boolean>(false);
  const [input, setInput] = useState<string>("");
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const [cities, setCities] = useState<any[] | undefined>();

  const { setCity } = useAppContext();
  const handleSubmit = async () => {
    if (!cities) return;

    const city = cities[0];
    const lat = Number(city.latitude.toFixed(2));
    const long = Number(city.longitude.toFixed(2));
    const name = city.name;
    const country = city.country;
    setInput(city.name);
    setCity({ lat, long, name, country });
  };

  const handleChange = async (e: ChangeEvent<HTMLInputElement>) => {
    setLoading(true);

    const value = e.target.value.trim();

    setInput(value);
  };

  useEffect(() => {
    const timeout = setTimeout(async () => {
      setLoading(true);
      const data = await getCities(input);
      setCities(data || undefined);
      setLoading(false);
    }, 500);

    return () => clearTimeout(timeout);
  }, [input]);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;

      if (inputRef.current && !inputRef.current.contains(target)) {
        setActive(false);
      }
    };

    document.addEventListener("click", handleClick);

    return () => document.removeEventListener("click", handleClick);
  }, []);

  return (
    <div className="flex gap-3 min-w-[340px] max-md:w-[100%] w-[50%]">
      <div
        ref={inputRef}
        className="bg-Neutral-800 flex gap-3 items-center p-2 rounded-md flex-1 relative"
      >
        <IoSearch className="text-Neutral-300" />
        <input
          value={input}
          type="search"
          className="outline-0 flex-1"
          placeholder="Search for a place..."
          onChange={handleChange}
          onClick={() => setActive(true)}
        />

        {active && (
          <SearchDropdown
            setInput={setInput}
            loading={loading}
            cities={cities ?? undefined}
          />
        )}
      </div>

      <button
        className="bg-Blue-500 hover:bg-Blue-700 cursor-pointer px-2 py-1 rounded-md"
        onClick={handleSubmit}
      >
        Search
      </button>
    </div>
  );
};

export default SearchInput;
