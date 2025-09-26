import React from "react";

const Loader = () => {
  return (
    <div className="flex items-center gap-5 p-2 ">
      <div className="loader"></div>
      <span className="italic text-[.8rem]">Search in progress </span>
    </div>
  );
};

export default Loader;
