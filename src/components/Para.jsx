import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Para = ({ text = "", scrollRef }) => {
  const paraRef = useRef(null);

  useEffect(() => {
    const words = paraRef.current.querySelectorAll(".word");

    words.forEach((word) => {
      gsap.fromTo(
        word,
        { opacity: 0.2 },
        {
          opacity: 1,
          scrollTrigger: {
            trigger: word, // 👈 har word ka apna trigger
            scroller: scrollRef,
            start: "top 65%",
            end: "top 55%",
            scrub: true,
          },
        }
      );
    });
  }, [scrollRef]);

  const splitText = text.split(" ");

  return (
    <p data-scroll 
      ref={paraRef}
      className="w-[53%] text-[#FFCE00] text-[5rem] md:text-[4rem] font-semibold leading-[0.95] tracking-[-0.02em] mb-27"
    >
      {splitText.map((word, i) => (
        <span key={i} className="word inline-block mr-2 opacity-20">
          {word}
        </span>
      ))}
    </p>
  );
};

export default Para;