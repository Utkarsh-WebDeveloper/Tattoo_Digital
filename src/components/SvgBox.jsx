import React from "react";

const SvgBox = ({ heading, para, svg }) => {
  return (
    <div className="group relative w-1/3 h-full bg-[#0E1212] text-white border border-white/10 flex flex-col justify-between pt-10 pl-10  overflow-hidden">
      
      {/* Heading */}
      <h2 className="text-sm font-semibold tracking-wide w-0.5">
        {heading}
      </h2>

      {/* SVG Center */}
      <div className="absolute  inset-0 flex items-center justify-center pointer-events-none">
        <img
          src={svg}
          alt="icon"
          className="w-[280px] h-auto absolute right-7 top-20 opacity-full text-medium transition duration-500 group-hover:scale-110 group-hover:opacity-100"
        />
      </div>

      {/* Paragraph */}
      <p className="font-medium leading-tight text-[20px] leading-relaxed text-gray-300 max-w-[90%] z-10">
        {para}
      </p>

      {/* Hover Overlay Effect */}
      <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition duration-500"></div>

    </div>
  );
};

export default SvgBox;