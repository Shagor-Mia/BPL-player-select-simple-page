import React from "react";
import navImg from "../../assets/logo.png";
import dollar from "../../assets/dollar-1.png";
const Navbar = ({ balance }) => {
  return (
    <div>
      <div className="navbar max-w-[1200px] mx-auto">
        <div className="flex-1">
          <a className="text-xl">
            <img src={navImg} alt="" />
          </a>
        </div>
        <div className="flex items-center">
          <span className="mr-1">{balance}</span>
          <span className="mr-1">Coin</span>
          <img src={dollar} alt="" />
        </div>
      </div>
    </div>
  );
};

export default Navbar;
