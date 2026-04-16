import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import Hori1Video from "../assets/videos/Hori-1-Video.gif";
import FlyingVideo from "../assets/videos/FlyingVideo.gif";
import EnergyPic from "../assets/videos/EnergyPic.avif";
import bearPhoto from "../assets/videos/bearPhoto.webp";

gsap.registerPlugin(ScrollTrigger);

const HorizontalScroll = () => {
  const sectionRef = useRef(null);
  const scrollRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const scroller = scrollRef.current;

    if (!section || !scroller) return;

    const ctx = gsap.context(() => {
      const totalScroll = scroller.scrollWidth - window.innerWidth;

      gsap.to(scroller, {
        x: -totalScroll,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${scroller.scrollWidth}`, 
          scrub: 1,
          pin: true,
          anticipatePin: 1,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen bg-[#FFCE00] text-black flex items-center overflow-hidden"
    >
      <div
        ref={scrollRef}
        className="relative flex items-center whitespace-nowrap"
      >
        <img
          src={Hori1Video}
          alt="Tattoo digital overlay"
          className="absolute top-[17%] left-[39.8%]  w-[320px] h-55 z-[100] object-cover pointer-events-none"
        />
        <img
          src={bearPhoto}
          alt="Tattoo digital overlay"
          className="absolute top-[54%] left-[54%]  w-[320px] h-55 z-[100] object-cover pointer-events-none"
        />
        <img
          src={EnergyPic}
          alt="Tattoo digital overlay"
          className="absolute top-[17%] left-[70.65%]  w-[320px] h-55 z-[100] object-cover pointer-events-none"
        />
        <img
          src={FlyingVideo}
          alt="Tattoo digital overlay"
          className="absolute top-[55%] left-[84.8%]  w-[320px] h-55 z-[100] object-cover pointer-events-none"
        />
        <p className="relative z-20 text-[80vh] font-extrabold leading-none pl-380 pr-10">
          TATTOO DIGITAL
        </p>
      </div>
    </section>
  );
};

export default HorizontalScroll;