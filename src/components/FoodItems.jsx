import React from "react";
import toast, { Toaster } from "react-hot-toast";

import FoodCard from "./FoodCard";
import FoodData from "../data/FoodData.js";

const FoodItems = () => {
   const handleToast = (name) => toast.success(` added ${name} to cart`);

   return (
      <>
         <Toaster position="top-center" reverseOrder={false} />
         <div className="px-2 py-10 md:px-0">
            <h1 className="text-3xl text-center lg:text-5xl">
               Find the <span className="font-serif text-blue">Best</span>{" "}
               Food For You
            </h1>
         </div>
         <div className="flex flex-wrap justify-center gap-10 lg:mx-20">
            {FoodData.slice(0, 8).map((food) => (
               <FoodCard
                  key={food.id}
                  id={food.id}
                  name={food.name}
                  price={food.price}
                  desc={food.desc}
                  rating={food.rating}
                  img={food.img}
                  handleToast={handleToast}
               />
            ))}
         </div>
      </>
   );
};

export default FoodItems;
