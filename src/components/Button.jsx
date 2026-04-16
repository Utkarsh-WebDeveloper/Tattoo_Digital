import React from "react";

const Button = ({ text, label, width = "200px", height, left, right, top }) => {
  const buttonText = text ?? label ?? "DISCOVER MORE";
  const style = {
    width,
    ...(height ? { height } : {}),
    ...(left ? { marginLeft: left } : {}),
    ...(right ? { marginRight: right } : {}),
    ...(top ? { marginTop: top } : {}),
  };

  return (
    <div className="flex justify-center py-10">
      <button
        style={style}
        className="inline-flex items-center justify-center rounded-none border border-white/10 bg-[#232b2b] px-6 py-5 text-[0.78rem] uppercase tracking-[0.15em] text-white transition duration-300 hover:bg-slate-800/95 focus:outline-none"
      >
        {buttonText}
      </button>
    </div>
  );
};

export default Button;
