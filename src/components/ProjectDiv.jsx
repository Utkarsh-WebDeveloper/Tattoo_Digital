import React from "react";

const ProjectDiv = ({
  number = "",
  title = "",
  subtitle = "",
  year = "",
  imageUrl = "",
}) => {
  return (
    
    <div className="relative w-full h-[220px] overflow-hidden border-t border-b border-gray-800 group">
      <div className="absolute inset-0 bg-black" />
      <div
        className="absolute inset-0 bg-cover bg-center transform translate-y-16 opacity-0 transition-all duration-700 ease-out group-hover:translate-y-0 group-hover:opacity-100"
        style={{
          backgroundImage: imageUrl ? `url(${imageUrl})` : "none",
        }}
      />
      <div className="absolute inset-0 bg-[#0E1212] transition-colors duration-700 group-hover:bg-black/40" />

      <div className="relative z-10 flex h-full items-center justify-between px-8">
        <div className="flex items-center gap-8">
          <span className="text-gray-300 text-[0.85rem]  tracking-[0.1em] uppercase opacity-60">
            {number}
          </span>
          <h2 className="text-white text-[4.5rem] font-bold leading-[0.9] tracking-[-0.04em]">
            {title}
          </h2>
        </div>

        <div className="flex flex-col items-end justify-center gap-2 text-right">
          <span className="text-gray-400 text-sm uppercase tracking-tight [word-spacing:15px] opacity-70">
            {subtitle}
          </span>
          <span className="text-gray-400 text-sm uppercase tracking-[0.35em] opacity-70">
            {year}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProjectDiv;
