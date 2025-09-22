import React from "react";
import navImg from "../../assets/logo.png";
import dollar from "../../assets/dollar-1.png";
const Navbar = () => {
  return (
    <div>
      <div className="navbar max-w-[1200px] mx-auto">
        <div className="flex-1">
          <a className="text-xl">
            <img src={navImg} alt="" />
          </a>
        </div>
        <div className="flex items-center">
          <span className="mr-1">8000000</span>
          <span className="mr-1">Coin</span>
          <img src={dollar} alt="" />
        </div>
      </div>
    </div>
  );
};

export default Navbar;
