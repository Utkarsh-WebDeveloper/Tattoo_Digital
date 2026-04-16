import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Para1 = ({ text = "", scrollRef }) => {
  const paraRef = useRef(null);

  useEffect(() => {
    if (!paraRef.current) return;

    const letters = paraRef.current.querySelectorAll(".letter");

    letters.forEach((letter) => {
      gsap.fromTo(
        letter,
        { opacity: 0.2 },
        {
          opacity: 1,
          scrollTrigger: {
            trigger: letter, // ✅ har letter ka apna trigger
            scroller: scrollRef?.current, // ✅ locomotive scroll
            start: "top 70%",
            end: "top 55%",
            scrub: true,
          },
        }
      );
    });
  }, [scrollRef]);

  return (
    <p
      ref={paraRef}
      className="w-[54%] text-white text-[1rem] md:text-[3.3rem] font-semibold leading-[0.99] tracking-[-0.07em] mb-27"
    >
      {text.split("").map((char, i) => (
        <span key={i} className="letter inline-block opacity-20">
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
    </p>
  );
};

export default Para1;