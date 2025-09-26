import { DropDownBtns, InitialStateImperial } from "@/app/types";
import React, { Dispatch, FC, SetStateAction } from "react";
import { FaCheck } from "react-icons/fa6";

interface Props {
  category: string;
  units: DropDownBtns[];
  unitSettings: InitialStateImperial;
  setUnitsSettings: Dispatch<SetStateAction<InitialStateImperial>>;
}

const DropdownContent: FC<Props> = ({
  category,
  units,
  unitSettings,
  setUnitsSettings,
}) => {
  const cat = category.replace(" ", "").toLowerCase();

  const handleSelect = (btn: DropDownBtns) => {
    setUnitsSettings((prev) => ({
      ...prev,
      [cat]: btn.value,
    }));
  };

  return (
    <div className="flex flex-col gap-1  border-b border-Neutral-600 pb-1 last:border-none last:pb-0">
      <h4 className="text-Neutral-300 text-[.8rem]">{category}</h4>
      <div className="flex flex-col ">
        {units.map((btn, i) => {
          const isSelected = unitSettings[cat] === btn.value;

          return (
            <button
              key={i}
              className={`flex  items-center justify-between rounded-md  p-2 cursor-pointer ${
                isSelected && "bg-Neutral-700"
              }`}
              onClick={() => handleSelect(btn)}
            >
              {btn.label} {isSelected && <FaCheck />}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default DropdownContent;
