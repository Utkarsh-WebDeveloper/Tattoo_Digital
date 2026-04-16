import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import tattoMoto from "../assets/images/tattoMoto.avif";
import rawWall from "../assets/images/rawWall.avif";
import kickAss from "../assets/images/kickAss.avif";

gsap.registerPlugin(ScrollTrigger);

const ImageStack = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const images = containerRef.current.querySelectorAll(".img");

    // initial state
    gsap.set(images, { opacity: 0 });
    gsap.set(images[0], { opacity: 1 });

    ScrollTrigger.create({
      trigger: containerRef.current,
      start: "top 60%",
      end: "top 10%",
      scrub: true,
      onUpdate: (self) => {
        const p = self.progress;

        if (p < 0.33) {
          gsap.to(images, { opacity: 0, duration: 0.2 });
          gsap.to(images[0], { opacity: 1, duration: 0.2 });
        } else if (p < 0.66) {
          gsap.to(images, { opacity: 0, duration: 0.2 });
          gsap.to(images[1], { opacity: 1, duration: 0.2 });
        } else {
          gsap.to(images, { opacity: 0, duration: 0.2 });
          gsap.to(images[2], { opacity: 1, duration: 0.2 });
        }
      },
      // markers: true
    });

  }, []);

  return (
    <div ref={containerRef} className="w-[300px] h-[200px]">
      <div className="relative w-full h-full overflow-hidden">

        <img src={tattoMoto} className="img absolute w-full h-full object-cover" />
        <img src={rawWall} className="img absolute w-full h-full object-cover" />
        <img src={kickAss} className="img absolute w-full h-full object-cover" />

      </div>
    </div>
  );
};

export default ImageStack;


