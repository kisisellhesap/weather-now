import { settingsUnits } from "@/app/constant";
import React, { FC, useState } from "react";
import DropdownContent from "./dropdown-content";
import { InitialStateImperial } from "@/app/types";
import { useAppContext } from "@/app/context/AppContext";

const SettingsDropdown: FC = () => {
  const { imperial, setImperial } = useAppContext();
  const [unitSettings, setUnitsSettings] =
    useState<InitialStateImperial>(imperial);

  const handleSubmit = async () => {
    setImperial(unitSettings);
  };

  return (
    <div className="absolute  z-10 right-0 rounded-md shadow-lg bg-Neutral-800 mt-2 p-2 text-sm min-w-[200px] border-1 border-Neutral-600">
      <button
        onClick={handleSubmit}
        className="mb-2 p-2 focus:outline-1 focus:outline-Neutral-0 w-full rounded-md cursor-pointer bg-Neutral-700 hover:bg-Neutral-600"
      >
        Switch to Imperial
      </button>

      <div className="flex flex-col gap-3">
        {settingsUnits.map((item, i) => (
          <DropdownContent
            key={i}
            category={item.category}
            units={item.units}
            unitSettings={unitSettings}
            setUnitsSettings={setUnitsSettings}
          />
        ))}
      </div>
    </div>
  );
};

export default SettingsDropdown;
