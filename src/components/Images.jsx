import React from "react";

const Images = ({
  src,
  width = "260px",
  height = "260px",
  top = "0",
  left = "auto",
  right = "auto",
  bottom = "auto",
  speed = 0, // 👈 scroll speed prop
}) => {
  return (
    <div
      data-scroll
      data-scroll-speed={speed}
      data-scroll-repeat
      className="absolute overflow-hidden rounded-sm border border-white/10 shadow-black/40"
      style={{
        width,
        height,
        top,
        left,
        right,
        bottom,
      }}
    >
      <img
        src={src}
        alt="project"
        className="h-full w-full object-cover"
      />
    </div>
  );
};

export default Images;