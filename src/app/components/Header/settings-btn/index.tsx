"use client";
import React, { FC, useEffect, useRef, useState } from "react";
import { IoMdSettings } from "react-icons/io";
import { IoIosArrowDown } from "react-icons/io";
import SettingsDropdown from "./settings-dropdown";
const SettingsBtn: FC = () => {
  const [active, setActive] = useState<boolean>(false);
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const toggle = () => {
    setActive(!active);
  };

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;

      if (wrapperRef.current && !wrapperRef.current.contains(target)) {
        setActive(false);
      }
    };

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return (
    <div ref={wrapperRef}>
      <button
        onClick={toggle}
        className="flex gap-2 items-center p-3 rounded-md bg-Neutral-800 text-sm cursor-pointer focus:outline-1 focus:outline-Neutral-0"
      >
        <IoMdSettings />
        <span>Units</span>
        <IoIosArrowDown />
      </button>

      {active && <SettingsDropdown />}
    </div>
  );
};

export default SettingsBtn;
