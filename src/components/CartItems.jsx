import React from "react";
import { useDispatch } from "react-redux";
import { Trash } from "lucide-react";
import { FaMinus, FaPlus } from "react-icons/fa";

import {
   removeFromCart,
   incrementQty,
   decrementQty,
} from "../redux/slices/CartSlice";

const CartItems = ({ id, img, name, price, rating, qty }) => {
   const dispatch = useDispatch();

   return (
      <div id={id} className="flex items-center gap-3 py-3 border-b last:border-b-0">
         <img
            className="flex-shrink-0 object-cover w-12 h-12 rounded"
            src={img}
            alt=""
         />
         <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
               <h3 className="text-sm font-semibold leading-snug truncate">{name}</h3>
               <p className="text-sm font-semibold text-blue">₹{price}</p>
            </div>
            <div className="flex items-center justify-between mt-2">
               <button
                  onClick={() => dispatch(removeFromCart({ id, img, name, price, qty }))}
                  type="button"
                  className="flex items-center text-xs text-gray-600 hover:text-black">
                  <Trash size={14} className="mr-1" /> Remove
               </button>
               <div className="flex items-center gap-2">
                  <button
                     className="px-2 py-1 text-xs rounded bg-blue text-black"
                     onClick={() => (qty > 1 ? dispatch(decrementQty({ id })) : null)}
                     type="button"
                  >
                     <FaMinus size={10} />
                  </button>
                  <span className="text-sm font-semibold w-5 text-center">{qty}</span>
                  <button
                     className="px-2 py-1 text-xs rounded bg-blue text-black"
                     onClick={() => dispatch(incrementQty({ id }))}
                     type="button"
                  >
                     <FaPlus size={10} />
                  </button>
               </div>
            </div>
         </div>
      </div>
   );
};

export default CartItems;
