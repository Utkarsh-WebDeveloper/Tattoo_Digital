import React from "react";

const Marquee = ({ items = [], speed = "20s" }) => {
  return (
    <div className="relative w-full overflow-hidden pt-14 ">
      {/* Marquee Track */}
      <div
        className="relative top-[10px] flex min-w-max whitespace-nowrap gap-8"
        style={{
          animation: `marquee ${speed} linear infinite`,
          animationTimingFunction: "linear",
          animationFillMode: "forwards",
        }}
      >
        {[...items, ...items].map((item, index) => (
          <span
            key={index}
            className="text-transparent bg-clip-text bg-gradient-to-r from-[#ffffff] via-[#C0C0C0] to-[#6B7280] text-[11rem] font-bold opacity-95 "
            style={{ letterSpacing: "-0.04em"}}
          >
            {item.toLowerCase().replace(/\bbrand\b/, "Brand")}
          </span>
        ))}
      </div>

    </div>
  );
};

export default Marquee;