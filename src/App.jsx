import React from 'react';
import Navbar from './components/Navbar';
import Marquee from './components/Marquee';
import Button from './components/Button';
import Images from './components/Images';
import Para1 from './components/Para1';
import HorizantalScroll from './components/HorizantalScroll';
import YellowSecond from './components/YellowSecond';
import LeftSection from './components/LeftSection';
import RightSection from './components/RightSection';
import SvgBox from './components/SvgBox';
import ImageStack from './components/ImageStack';
import LeftFotter from './components/LeftFotter';
import RightFotter from './components/RightFotter';
import Fotter from './components/Fotter';
import Loader from './components/MidLogo';
import CustomCursor from './components/CustomCoursor';




import tdHeroVideo from './assets/videos/tdherodesktop.mp4'; // correct import
import Para from './components/Para';
import ProjectDiv from './components/ProjectDiv';
import projectBg1 from './assets/images/golden_can.avif';
import projectBg2 from './assets/images/rawWall.avif';
import accidentCars from './assets/images/accidentCars.avif';
import boletbike from './assets/images/boletbike.avif';
import kickAss from './assets/images/kickAss.avif';
import tattoProject from './assets/images/tattoProject.avif';
import rawWall from './assets/images/rawWall.avif';
import tattoMoto from './assets/images/tattoMoto.avif'
import jobFlow from './assets/images/jobFlow.avif';
import yellowChain from './assets/images/yellowChain.avif';
import yellowThar from './assets/images/yellowThar.avif';
import yellowGRO from './assets/images/yellowGRO.avif';
import yellowMan from './assets/images/yellowMan.avif';
import yellowOpticals from './assets/images/yellowOpticals.avif';
import yellowTree from './assets/images/yellowTree.avif';
import yellowJungle from './assets/images/yellowJungle.avif';
import hotel from './assets/images/hotel.avif';
import blackWhiteBolet from './assets/images/blackWhiteBolet.avif';
import kickassAward from './assets/images/kickassAward.avif';
import codeInBlackWhite from './assets/images/codeInBlackWhite.avif';
import boxingset from './assets/images/boxingset.avif';
import yellowBolet from './assets/images/yellowBolet.avif';
import kickAssCap from './assets/images/kickAssCap.avif';
import finishBolet from './assets/images/finishBolet.avif';
import capInBlack from './assets/images/capInBlack.webp';
import shoopha from './assets/images/2-shoopha.avif';
import code2Man from'./assets/images/code2Man.avif';
import codingMan from'./assets/images/codingMan.avif';
import Hori1Video from './assets/videos/Hori-1-Video.gif';
import FlyingVideo from './assets/videos/FlyingVideo.gif';
import EneergyPic from './assets/videos/EnergyPic.avif';
import bearPhoto from './assets/videos/bearPhoto.webp';
import Svg1 from './assets/svg/Svg1.svg';
import Svg2 from './assets/svg/Svg2.svg';
import Svg3 from './assets/svg/Svg3.svg';


import { useEffect, useRef , useState } from "react";
import LocomotiveScroll from "locomotive-scroll";
import "locomotive-scroll/dist/locomotive-scroll.css";import "locomotive-scroll/dist/locomotive-scroll.css";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import MidLogo from './components/MidLogo';
gsap.registerPlugin(ScrollTrigger);



const App = () => {
  
  
  
  const scrollRef = useRef(null);

  useEffect(() => {
    const locoScroll = new LocomotiveScroll({
      el: scrollRef.current,
      smooth: true,
    });

    return () => locoScroll.destroy();
  }, []);



  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);





  const navItems = ["WORK", "THE CREW", "SERVICES", "NEED A PARTNER" , "DONTACT" , "THE GARAGE" , "COLAB PROGRAM"];
  const items = ["brand", "horsepower", "meets", "digital", "handling"];
  return (
    <>

    <CustomCursor />  {/* 👈 sabse upar lagao */}

    
     {/* ✅ Loader overlay */}
      {loading && <MidLogo />}

      
      {/* ✅ FIXED RIGHT NAV */}
      <div className="flex m-12  flex-col items-end gap-0.9 fixed  right-0.5 top-[70px] -translate-y-1/2 z-[999] font-medium">    
        {navItems.map((item, index) => (    
          <a key={index} href="#" className="text-white text-sm">    
            {item}    
          </a>    
        ))}    
      </div>

      <div ref={scrollRef} data-scroll-container>
        
        <section data-scroll-section  className="relative isolate w-full h-screen ">
         {/* Video Background */}
         <div data-scroll data-scroll-speed="-0.5" data-scroll-repeat className="video-container absolute top-0 left-0 w-full h-screen">
          <video 
           className="absolute top-0 left-0 w-full h-full object-cover z-0"
            src={tdHeroVideo}  
           autoPlay
           loop
           muted
         />
         </div>
         
       
         {/* Navbar */}
         <div  className="relative z-10">
           <Navbar />
         </div>
       
         {/* Marquee (separate absolute positioning) */}
         <div data-scroll data-scroll-speed="0.7" className="absolute bottom-1 left-0 w-full z-10">
             <Marquee data-scroll   items={items} speed="17s" />
         </div>
        </section>

        <section  data-scroll-section className="relative w-full min-h-full bg-[#0E1212] text-white px-12 pt-180 pb-12 ">
          <h1 data-scroll className="text- font-SF-Pro-Display-Medium font-medium text-white text-sm [word-spacing:6px]">/  ALL  GAS,  NO  BRAKE</h1> 
          <div data-scroll className="mt-10">
            <Para  data-scroll text="Calculated risks are the only course of action. Playing it safe is the fastest way to fail at digital." />
            <Para  data-scroll text="At the current pace of innovation, slow and steady isn't even in the race." />
            <Para  data-scroll text="We help you go beyond the playbook." />
          </div>
          <h1 className="text- font-SF-Pro-Display-Medium font-medium text-white text-sm [word-spacing:6px] mt-60">/  SELECTED WORK</h1>
  
        </section>

        <section data-scroll-section >
          <ProjectDiv
            number="01"
            title="TRULY GOOD FOODS"
            subtitle="DIGITAL STARTEGY / PRODUCTION / DESIGN / DEVELOPMENT"
            year="2024"
            imageUrl={yellowChain}
          />
          <ProjectDiv
            number="02"
            title="DELTA BEVERAGE"
            subtitle="DIGITAL STRATEGY / DESIGN / DEVELOPMENT"
            year="2025"
            imageUrl={projectBg1}
          />
          <ProjectDiv
            number="03"
            title="TLC 4X4"
            subtitle="DIGITAL STRATEGY / DESIGN / DEVELOPMENT"
            year="2024"
            imageUrl={yellowThar}
          />
          <ProjectDiv
            number="04"
            title="GGRO LIGHTINGSOLUTIONS"
            subtitle="PRODUCTION / DIGITAL STRATEGY / DESIGN / DEVELOPMENT"
            year="2022"
            imageUrl={yellowGRO}
          />
          <ProjectDiv
            number="05"
            title="BUFFALO JACKSON"
            subtitle="DIGITAL STRATEGY /PRODUCTION / DESIGN / DEVELOPMENT"
            year="2023"
            imageUrl={yellowMan}
          />
          <ProjectDiv
            number="06"
            title="HENRIETTA SAID"
            subtitle="DIGITAL STRATEGY / DESIGN / DEVELOPMENT"
            year="2023"
            imageUrl={yellowOpticals}
          />
          <ProjectDiv
            number="07"
            title="SENIX TOOLS"
            subtitle="DIGITAL STRATEGY / DESIGN / DEVELOPMENT / PRODUCTION"
            year="2023"
            imageUrl={yellowTree}
          />
          <ProjectDiv
            number="08"
            title="AEROFLEX"
            subtitle="DIGITAL STRATEGY / DESIGN / DEVELOPMENT /PRODUCTION"
            year="2025"
            imageUrl={yellowJungle}
          />
          
        </section>

        <section data-scroll-section className="relative w-full min-h-screen  bg-[#0E1212] pl-6 pr-8 pb-1">
          <Button />
          <div data-scroll  className="relative mx-auto mt-10 h-500  max-w-310">
            <Images  src={capInBlack} speed={0.1} width="340px" height="340px" top="790px" left="10" />
            <Images  src={boletbike} speed={0.2} width="330px" height="280px" top="80px" right="240px" />
            <Images  src={finishBolet} speed={0.4} width="360px" height="470px" top="220px" left="21%" />
            <Images  src={tattoProject} speed={0.1} width="320px" height="450px" top="1120px" right="1px" />
            <Images  src={jobFlow} speed={0} width="280px" height="350px" top="1200px" left="51%" />
            <Images  src={code2Man} speed={0.2} width="370px" height="400px" top="1500px" left="0" />
          </div>

          <div data-scroll  className="relative mt-30 ml-130 h-135 w-237">
            <h1 className="mb-7 text- font-SF-Pro-Display-Medium font-medium text-white text-sm [word-spacing:6px]  ">/  WHO  WE  ARE</h1>
            <Para1  scrollRef={scrollRef.current} text="We are a motley crew of creative nerds. We have each other's backs. We cover our clients' flanks. We will push the limits of strategy and design while keeping code clean and scalable." />
            <div className="absolute w-87 h-90 top-42 right-0.5">
              <img className="object-cover absolute w-85 h-90 right-1 top-[-90]" src={codingMan} alt="sideImage" />
            </div>
            <Button text="EXPLORE OUR TEAM" width="220px" height="60px" left="-740px" right="0" top="-115px" />
          </div>
          <div data-scroll className="relative mx-auto  h-480  max-w-310">
            <Images  speed={0.6} src={kickassAward}  width="300px" height="420px" top="510px" left="670px" />
            <Images  speed={0} src={blackWhiteBolet} width="370px" height="330px" top="160px" right="480px" />
            <Images  speed={0.1} src={hotel} width="420px" height="470px" top="20px" left="-12%" />
            <Images  speed={0.6} src={yellowBolet} width="400px" height="510px" top="1250px" right="200px" />
            <Images  speed={0} src={boxingset} width="280px" height="300px" top="1000px" left="88.53%" />
            <Images  speed={0.2} src={kickAssCap} width="300px" height="340px" top="1600px" left="420px" />
            <Images  speed={0} src={codeInBlackWhite} width="390px" height="270px" top="1000px" left="-100px" />
          </div>
  
        </section>

        <section data-scroll-section   className="relative min-h-screen bg-[#FFCE00] w-full z-3000">
          <HorizantalScroll/>
          <YellowSecond/>
        </section>
  
        <section data-scroll-section data-scroll  data-scroll-speed={-0.5}   className="bg-[#0E1212] relative h-screen w-full flex items justify-between">
          <LeftSection/>
  
          {/* Center Image */}
          <img
            src={accidentCars}
            alt="center"
            className="absolute top-[62%] left-[51%] -translate-x-1/2 -translate-y-1/2 w-270 h-auto z-10"
          />
  
          <RightSection/>
        </section>
  
        <section data-scroll-section data-scroll data-scroll-speed={0} className="relative w-full min-h-screen bg-[#0E1212] pt-23">
        <h1 className=" w-200 h-auto pl-12 10text- font-SF-Pro-Display-Medium font-medium text-white text-sm [word-spacing:6px]  ">/ ARE YOU AN AGENCY THAT NEEDS A PARTNER?  </h1>
        <p className="leading-tight w-full h-auto pt-10 text-white pl-12 pb-15 text-5xl font-medium tracking-tighter">Win bigger contracts and deliver more value with our full-stack digital services. We power the work, you own the success.</p>
        <div className="w-full h-[550px] relative pt-15 flex">
          <SvgBox 
            heading="DEVELOPMENT PARTNER"
            para="Whether you need immersive experiences, dynamic digital tools, or custom interactive solutions, our development team is ready to build."
            svg={Svg1}
          />
        
          <SvgBox 
            heading="STRATEGY PARTNER"
            para="Our team integrates seamlessly with yours, providing the strategic high level thinking and technical expertise you need to take on bigger, more complex digital projects."
            svg={Svg2}
          />
        
          <SvgBox 
            heading="DESIGN PARTNER"
            para="We craft digital experiences that don’t just look great, they work, guiding users from first click to conversion and everything in between."
            svg={Svg3}
          />
        </div>
        <Button text="BECOME A PARTNER" width="240px" height="60px" left="0px" right="0" top="-15px"/>
       
        <div className="relative w-full bg-[#0E1212]">
          
            <p className="
              w-full md:w-[70%] lg:w-[45%] 
              mx-auto 
              text-[#F47907] 
              text-[1.9rem] md:text-[2.5rem] lg:text-[3.5rem] xl:text-[4rem] 
              font-medium leading-tight 
              tracking-[-0.05em] md:tracking-[-0.08em] 
              [word-spacing:-2px] md:[word-spacing:-4px] 
              text-center
            ">
              Our focus is on purposeful decision-making for our clients based on what will work and not always what is “Cool” The right tool for the right job, always.
            </p>
          
            {/* 🔥 IMPORTANT SCROLL AREA */}
            <div className="h-[40vh] flex justify-center items-start mt-[-2%] mt-0">
              <ImageStack />
            </div>

            </div>
     
             <div className="w-full h-130 relative pt-15 flex flex-col items-center justify-center">
               <div className="w-full h-60 flex justify-between">
                 <LeftFotter/>
                 <RightFotter/>
               </div>
               <Fotter/>
             </div>
                      </section>


      </div>
     
    </>
  )
}

export default App
