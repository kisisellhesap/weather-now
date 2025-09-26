"use client";
import React, {
  createContext,
  useContext,
  useState,
  ReactNode,
  useEffect,
} from "react";
import { City, InitialStateImperial } from "../types";
import { initialState, initialStateCity } from "../constant";

interface AppContextType {
  allWeather: any[];
  setAllWeather: React.Dispatch<React.SetStateAction<any[]>>;
  imperial: InitialStateImperial;
  setImperial: React.Dispatch<React.SetStateAction<InitialStateImperial>>;
  city: City;
  setCity: React.Dispatch<React.SetStateAction<City>>;
  loading: boolean;
  setLoading: React.Dispatch<React.SetStateAction<boolean>>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [allWeather, setAllWeather] = useState<any[]>([]);
  const [city, setCity] = useState<City>(initialStateCity);
  const [imperial, setImperial] = useState<InitialStateImperial>(initialState);
  const [loading, setLoading] = useState<boolean>(true);
  // ilk açılışta localStorage’dan verileri yükle
  useEffect(() => {
    const storedCity = localStorage.getItem("city");
    const storedImperial = localStorage.getItem("imperial");
    const storedWeather = localStorage.getItem("allWeather");

    if (storedCity) setCity(JSON.parse(storedCity));
    if (storedImperial) setImperial(JSON.parse(storedImperial));
    if (storedWeather) setAllWeather(JSON.parse(storedWeather));
  }, []);

  // değişiklikleri localStorage’a kaydet
  useEffect(() => {
    localStorage.setItem("city", JSON.stringify(city));
  }, [city]);

  useEffect(() => {
    localStorage.setItem("imperial", JSON.stringify(imperial));
  }, [imperial]);

  useEffect(() => {
    localStorage.setItem("allWeather", JSON.stringify(allWeather));
  }, [allWeather]);

  return (
    <AppContext.Provider
      value={{
        loading,
        setLoading,
        allWeather,
        setAllWeather,
        imperial,
        setImperial,
        city,
        setCity,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

// Custom hook
export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useAppContext must be used within AppProvider");
  }
  return context;
};
