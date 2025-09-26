import React, { FC } from "react";

interface Props {
  title: string;
  value: string;
  symbol?: string;
}
const GeneralContent: FC<Props> = ({ title, value, symbol }) => {
  return (
    <div className="p-3 rounded-lg bg-Neutral-800 flex flex-col gap-5">
      <h5 className="text-Neutral-300 text-sm">{title}</h5>
      <span className="text-2xl">
        {value} {symbol}
      </span>
    </div>
  );
};

export default GeneralContent;
