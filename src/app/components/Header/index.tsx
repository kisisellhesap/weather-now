import Image from "next/image";
import React, { FC } from "react";
import SettingsBtn from "./settings-btn";

const Header: FC = () => {
  return (
    <header className="flex gap-5 items-center justify-between relative">
      <Image
        src={"./images/logo.svg"}
        width={200}
        height={200}
        alt="logo"
        priority
      />

      <SettingsBtn />
    </header>
  );
};

export default Header;
