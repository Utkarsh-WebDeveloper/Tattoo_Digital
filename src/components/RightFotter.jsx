import React from "react";

const RightFooter = () => {
  return (
    <div className="w-[45%] h-[80%] flex justify-between pr-12 pt-12 text-white">

      {/* LEFT SIDE (WRITE TO US) */}
      <div className="flex flex-col gap-6">
        
        <h3 className="text-sm tracking-wide text-gray-400">
          / WRITE TO US
        </h3>

        <div className="flex flex-col gap-4 text-sm tracking-wide">
          
          <div>
            <p className="text-gray-400 font-medium">TELEPHONE</p>
            <p className="mt-1 font-medium">7049007150</p>
          </div>

          <div>
            <p className="text-gray-400">EMAIL</p>
            <p className="mt-1">GENERAL: HELLO@TATTOOPROJECTS.COM</p>
            <p>NEW BIZ: AHOY@TATTOOPROJECTS.COM</p>
            <p>CAREERS: HIRING@TATTOOPROJECTS.COM</p>
          </div>

        </div>

        {/* BACK TO TOP */}
        <div className="mt-8 flex items-center gap-2 cursor-pointer group">
          <span className="text-lg group-hover:-translate-y-1 transition">
            ↗
          </span>
          <p className="text-sm font-medium tracking-wide">
            BACK TO THE TOP
          </p>
        </div>

      </div>

      {/* RIGHT SIDE (MEET US) */}
      <div className="flex flex-col gap-6">
        
        <h3 className="text-sm tracking-wide text-gray-400 font-medium">
          / MEET US
        </h3>

        <div className="text-sm tracking-wide">
          <p className="text-gray-400 font-medium">ADDRESS</p>
          <p className="mt-1 leading-relaxed">
            TATTOO PROJECTS <br />
            704 MORRIS STREET <br />
            CHARLOTTE, NC 28202
          </p>
        </div>

      </div>

    </div>
  );
};

export default RightFooter;
