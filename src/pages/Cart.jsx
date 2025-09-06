import React from "react";
import { Link } from "react-router-dom";
import { Scrollbars } from "react-custom-scrollbars-2";
import { useSelector } from "react-redux";

import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import CartItems from "../components/CartItems";

const Cart = () => {
   const cartItems = useSelector((state) => state.cart.cart);

   // Calculate Total Price
   const totalPrice = cartItems.reduce(
      (total, item) => total + item.qty * item.price,
      0
   );

   return (
      <>
         <Navbar />

         <main className="max-w-7xl mx-auto px-4 py-10 sm:px-6 lg:px-8 space-y-10">
            {/* Header */}
            <div className="text-center">
               <h1 className="text-4xl font-extrabold tracking-tight text-gray-900">
                  Your Cart
               </h1>
               <p className="mt-2 text-lg text-gray-500">
                  Add items to your cart and place your order
               </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
               {/* Left: Cart Items */}
               <section className="bg-white p-6 rounded-xl shadow-lg border border-gray-200">
                  <h2 className="text-xl font-semibold text-gray-800 mb-4">Cart Items</h2>

                  <Scrollbars style={{ height: 350 }} autoHide>
                     {cartItems.length > 0 ? (
                        <div className="space-y-4 pr-2">
                           {cartItems.map((food) => (
                              <CartItems
                                 key={food.id}
                                 {...food}
                              />
                           ))}
                        </div>
                     ) : (
                        <div className="flex items-center justify-center h-full text-gray-500 text-lg font-medium">
                           Your cart is empty!
                        </div>
                     )}
                  </Scrollbars>

                  <div className="mt-6 border-t pt-4 text-right">
                     <p className="text-lg font-semibold text-gray-700">
                        Total :-  {" "}
                        <span className="text-orange-600 font-bold">
                           ₹{totalPrice.toFixed(2)}
                        </span>
                     </p>
                  </div>
               </section>

               {/* Right: Checkout Form */}
               <section className="bg-gray-50 p-6 rounded-xl shadow-lg border border-gray-200">
                  <h2 className="text-xl font-semibold text-gray-800 mb-4">Checkout</h2>

                  <form className="space-y-5">
                     <input
                        type="tel"
                        placeholder="Phone number"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:outline-none"
                     />
                     <input
                        type="text"
                        placeholder="Street address"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:outline-none"
                     />
                     <div className="flex space-x-4">
                        <input
                           type="text"
                           placeholder="City"
                           className="w-1/2 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:outline-none"
                        />
                        <input
                           type="text"
                           placeholder="State"
                           className="w-1/2 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:outline-none"
                        />
                     </div>
                     <input
                        type="text"
                        required="true"
                        placeholder="Postal Code"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:outline-none"
                     />
                     <input
                        type="text"
                        placeholder="Country"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:outline-none"
                     />

                     <button
                        type="submit"
                        className="w-full py-3 mt-4 bg-orange-600 hover:bg-orange-700 text-white font-semibold rounded-lg transition-colors duration-200"
                     >
                        Pay ₹{totalPrice.toFixed(2)}
                     </button>
                     <div className="flex justify-end gap-4">
               <Link to="/menu">
                  <button
                     type="button"
                     className="px-4 py-2 text-sm font-medium border border-gray-800 text-gray-800 rounded-lg hover:bg-gray-100 transition"
                  >
                     Back to shop
                  </button>
               </Link>
               <Link to="/success">
                  <button
                     type="button"
                     className="px-4 py-2 text-sm font-medium bg-yellow hover:bg-yellow-500 text-black rounded-lg transition"
                  >
                     Checkout
                  </button>
               </Link>
            </div>
                  </form>
               </section>
            </div>

            {/* Navigation Buttons */}
            
         </main>

         <Footer />
      </>
   );
};

export default Cart;
