import React from "react";

const FooterBottom = () => {
  return (
    <div className="w-full bg-[#0E1212] flex justify-center h-full mt-35 ">
      
      {/* Rounded Container */}
      <div className="w-[95%] bg-[#EDEDED] font-medium rounded-t-[30px] px-10 py-6 flex items-center justify-between text-black text-sm tracking-wide">
        
        {/* LEFT */}
        <p>
          2025 © TATTOO PROJECTS, LLC. ALL RIGHTS RESERVED.
        </p>

        {/* CENTER */}
        <div className="flex gap-6">
          <p className="cursor-pointer">IN</p>
          <p className="cursor-pointer">IG</p>
        </div>

        {/* RIGHT */}
        <div className="flex gap-4 items-center">
          <p className="cursor-pointer">PRIVACY</p>
          <span>\</span>
          <p className="cursor-pointer">TERMS</p>
        </div>

      </div>

    </div>
  );
};

export default FooterBottom;