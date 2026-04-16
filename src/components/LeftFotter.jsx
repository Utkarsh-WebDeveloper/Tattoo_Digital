import React, { useEffect, useState } from "react";

const LeftFotter = () => {
  const words = ["wow", "discover", "create", "work"];
  const [index, setIndex] = useState(0);
  const [animate, setAnimate] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setAnimate(false); // 👈 hide current

      setTimeout(() => {
        setIndex((prev) => (prev + 1) % words.length);
        setAnimate(true); // 👈 show next
      }, 200); // small delay for smooth exit

    }, 1500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-20%] h-[80%] flex flex-col pl-12 pt-12 gap-12">
      
      <h2 className="text-sm font-semibold tracking-wide w-full text-white">
        / READY TO MAKE IT OFFICIAL
      </h2>

      <h1 className="font-bold tracking-tighter text-white text-[4.5em] leading-none ">
        let's{" "}
        
        {/* 🔥 ANIMATION WRAPPER */}
        <span className="inline-block overflow-hidden h-[1em] align-bottom">
          
          <span
            className={`text-[#FFCE00] inline-block transition-all duration-500 ${
              animate
                ? "translate-y-0 opacity-100"
                : "translate-y-full opacity-0"
            }`}
          >
            {words[index]}
          </span>

        </span>{" "}
        
        <br/>together.
      </h1>

    </div>
  );
};

export default LeftFotter;
