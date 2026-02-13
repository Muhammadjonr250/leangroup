import React from "react";
import bgImage from "../assets/1.jpg";

function Hero() {
  return (
    <div
      className="relative w-full min-h-[520px] md:min-h-[600px] flex items-center bg-cover bg-center"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
     
      <div className="absolute inset-0 bg-black/30"></div>

    
      <div className="relative z-10 max-w-[1300px] mx-auto w-full px-4 md:px-10">
        <div className="max-w-2xl">
          <h3 className="text-[14px] md:text-[16px] text-gray-200">
            LEANGROUP - тубы и этикетки
          </h3>

          <h1 className="text-[28px] md:text-[50px] font-bold text-white mt-2 leading-tight">
            Ламинатные тубы
          </h1>

          <p className="text-[15px] md:text-[18px] text-gray-200 pt-4 leading-relaxed">
            Используются для производства зубных паст. Широко применяются в
            сегменте косметики, пищевой индустрии, парафармацевтике, бытовой
            химии и DIY (Do-it-Yourself).
          </p>

          <button className="bg-orange-500 text-white py-3 px-7 rounded-[12px] mt-6 hover:scale-105 transition duration-300">
            Каталог
          </button>
        </div>
      </div>
    </div>
  );
}

export default Hero;
