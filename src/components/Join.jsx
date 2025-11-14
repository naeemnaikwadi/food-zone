import React from "react";
import { Link } from "react-router-dom";

const Join = () => {
   return (
      <div className=" lg:flex lg:w-full lg:h-[40vw] lg:items-center lg:justify-center lg:bg-blue lg:-my-10">
         <div className="grid grid-cols-1 auto-rows-min">
            <div className="grid grid-cols-12 gap-2 pt-10 px-5 lg:gap-5 lg:pt-20">
               <div className="col-span-4"></div>
               <div className="col-span-8">
                  <h1 className="text-2xl text-white lg:text-6xl">Join Our Team</h1>
                  <p className="mt-4 text-white">
                     Lorem ipsum dolor sit amet consectetur adipisicing elit. Enim,
                     corporis?
                  </p>
                  <button className="mt-5 bg-white rounded-md px-2 py-2 text-black">
                     Join Now
                  </button>
               </div>
            </div>
         </div>
      </div>
   );
};

export default Join;
