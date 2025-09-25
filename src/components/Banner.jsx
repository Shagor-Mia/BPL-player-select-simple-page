import React from "react";
import BannerShadow from "../assets/bg-shadow.png";
import BannerPoster from "../assets/banner-main.png";

const Banner = () => {
  return (
    <div className="max-w-[1200px] mx-auto my-5">
      <div
        className=" min-h-[500px] rounded-2xl bg-gray-900 flex justify-center items-center"
        style={{ backgroundImage: `url(${BannerShadow})` }}
      >
        <div className="flex flex-col justify-center items-center gap-4">
          <img src={BannerPoster} alt="" />
          <h1 className="text-4xl text-white font-bold">
            Assemble Your Ultimate Dream 11 Cricket Team
          </h1>
          <h3 className="text-2xl text-gray-400">
            Beyond Boundaries Beyond Limits
          </h3>
          <button
            className="px-3 py-2 rounded-2xl border-2 text-white hover:cursor-pointer hover:text-gray-800 hover:bg-gradient-to-r from-pink-500 to-yellow-400 
  shadow-[0_0_10px_rgba(255,200,0,0.5)]  "
          >
            claim free credit
          </button>
          <button> submit</button>
        </div>
      </div>
    </div>
  );
};

export default Banner;
