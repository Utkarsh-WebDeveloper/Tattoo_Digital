import React from 'react';
import Para1 from "./Para1";

import MarqueeImage from '../assets/images/MarqueeImage.png';

const YellowSecond = () => {
  return (
    <section  className="relative h-auto w-full ">
        <div className="relative h-auto w-full flex justify-evenly ">

        <div className="relative mt-[100px] h-150 w-83">
            <h1 className=" mb-7 text- font-SF-Pro-Display-Medium font-medium text-black text-sm [word-spacing:6px]  ">/  DIGITAL</h1>
            <div className=" w-full h-[1px] left-14 bg-black mb-6"></div>
            <p className="font-medium text-sm">Starting with user-centered thinking our team provides a knowledgebase and understanding of how to move people in the digital landscape. No matter the channel we can help define the story, experience, technology and implementation to help our clients teams succeed and grow.</p>
        </div>

        <div className="relative mt-[100px] h-150 w-83">
            <h1 className=" mb-7 text- font-SF-Pro-Display-Medium font-medium text-black text-sm [word-spacing:6px]  ">/  GROWTH  MARKETING</h1>
            <div className=" w-full h-[1px] left-14 bg-black mb-6"></div>
            <p className="font-medium text-sm">Growth marketing got watered down by LinkedIn gurus. Our team delivers meaningful revenue by learning your business, your audience, and your margins. No shortcuts. Just sustainable growth that sticks.</p>
        </div>

        <div className="relative mt-[100px] h-150 w-83">
            <h1 className=" mb-7 text- font-SF-Pro-Display-Medium font-medium text-black text-sm [word-spacing:6px]  ">/  SOCIAL</h1>
            <div className=" w-full h-[1px] left-14 bg-black mb-6"></div>
            <p className="font-medium text-sm">Social is the proving ground. Customers use it to validate your brand before they ever convert. We integrate with a social team that drives audiences seamlessly from Instagram, LinkedIn, or TikTok back to your site—where validation turns into sales.</p>
        </div>

        <div className="relative mt-[100px] h-150 w-83">
            <h1 className=" mb-7 text- font-SF-Pro-Display-Medium font-medium text-black text-sm [word-spacing:6px]  ">/  PRODUCTION</h1>
            <div className=" w-full h-[1px] left-14 bg-black mb-6"></div>
            <p className="font-medium text-sm">Production can make or break digital projects. That’s why we built it in-house: 3D, motion, video, and a fully lit cyc wall studio. Few can match the scale and speed we deliver.</p>
        </div>
        </div>

        <img className="absolute top-[420px]" src={MarqueeImage} alt="MarqueeImage"/>

        

    </section>
    
  )
}

export default YellowSecond
