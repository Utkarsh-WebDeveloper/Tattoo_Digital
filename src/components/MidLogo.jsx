// Loader.jsx
import React from "react";
import logoTatto from  '../assets/images/logoTatto.gif';

const MidLogo = () => {
  return (
    <div className="fixed top-0 left-0 w-full h-screen bg-black z-[9999] flex items-center justify-center">
      
      {/* Center Image */}
      <img 
        src={logoTatto}   // 👉 apni image path daal
        alt="loading"
        className="w-40 h-40 object-contain animate-pulse"
      />

    </div>
  );
};

export default MidLogo;