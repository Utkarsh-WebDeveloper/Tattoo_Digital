import React from 'react';
import Button from './Button.jsx';

const LeftSection = () => {
  return (
    <div className="w-[29rem] z-[100]   flex flex-col items-start gap-6 pl-12 pt-16 ">
      <h1 className="text-bold text-[#FFCE00] text-[7.5em] leading-[0.9]  font-extrabold">THE<br/> JUNK <br/> YARD</h1>
      <p className="text-white">Welcome to the scrap heap. For every site that launches, plenty of Figma files go down in flames. Here are a few of our favorite also rans, concepts too good to delete, and deserve a chance to be recycled.</p>
      <Button text="SEE ALL" width="150px" height="70px" left="0px" right="0" top="-35px"/>
    </div>
  )
}

export default LeftSection
