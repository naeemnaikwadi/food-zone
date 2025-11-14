import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Scrollbars } from "react-custom-scrollbars-2";
import { useSelector } from "react-redux";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";

import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import CartItems from "../components/CartItems";

const Cart = () => {
   const cartItems = useSelector((state) => state.cart.cart);
   const [form, setForm] = useState({
      name: "",
      address: "",
      phone: "",
      altPhone: "",
      notes: "",
      city: "",
      state: "",
      postalCode: "",
   });
   const [submitting, setSubmitting] = useState(false);

   // Calculate Total Price
   const totalPrice = cartItems.reduce(
      (total, item) => total + item.qty * item.price,
      0
   );

   const handleChange = (e) => {
      const { name, value } = e.target;
      setForm((prev) => ({ ...prev, [name]: value }));
   };

   const handleSubmit = async (e) => {
      e.preventDefault();
      if (cartItems.length === 0) {
         toast.error("Your cart is empty");
         return;
      }
      if (!form.name || !form.address || !form.phone) {
         toast.error("Please fill name, address and phone");
         return;
      }
      setSubmitting(true);
      try {
         const items = cartItems.map((i) => ({ id: i.id, name: i.name, price: i.price, qty: i.qty }));
         const customer = {
            name: form.name,
            address: `${form.address}${form.city ? ", " + form.city : ""}${form.state ? ", " + form.state : ""}${form.postalCode ? " - " + form.postalCode : ""}`,
            phone: form.phone,
            altPhone: form.altPhone,
            notes: form.notes,
         };
         const baseURL = import.meta.env.VITE_API_BASE_URL || "http://localhost:7000";
         const { data } = await axios.post(`${baseURL}/api/orders`, { items, customer });
         toast.success("Order placed! We will call you to reconfirm the order.");
         window.location.href = "/success";
      } catch (err) {
         toast.error(err?.response?.data?.error || "Failed to place order");
      } finally {
         setSubmitting(false);
      }
   };

   return (
      <>
         <Toaster position="top-center" />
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

                  <form className="space-y-5" onSubmit={handleSubmit}>
                     <input name="name" value={form.name} onChange={handleChange} type="text" placeholder="Full name" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:outline-none" />
                     <input name="phone" value={form.phone} onChange={handleChange} type="tel" placeholder="Phone number" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:outline-none" />
                     <input name="altPhone" value={form.altPhone} onChange={handleChange} type="tel" placeholder="Alternate phone number" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:outline-none" />
                     <input name="address" value={form.address} onChange={handleChange} type="text" placeholder="Street address" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:outline-none" />
                     <div className="flex space-x-4">
                        <input name="city" value={form.city} onChange={handleChange} type="text" placeholder="City" className="w-1/2 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:outline-none" />
                        <input name="state" value={form.state} onChange={handleChange} type="text" placeholder="State" className="w-1/2 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:outline-none" />
                     </div>
                     <input name="postalCode" value={form.postalCode} onChange={handleChange} type="text" placeholder="Postal Code" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:outline-none" />
                     <textarea name="notes" value={form.notes} onChange={handleChange} placeholder="Delivery notes (optional)" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:outline-none" />

                     <p className="text-sm text-gray-600">After order placed, we will call you to reconfirm the order.</p>

                     <div className="flex justify-end gap-4 mt-2">
               <Link to="/menu">
                  <button
                     type="button"
                     style={{ background: "#8b221c" }}
                     className="px-4 py-2 text-sm font-medium border border-gray-800 text-white rounded-lg hover:bg-gray-100 transition"
                  >
                     Back to shop
                  </button>
               </Link>
               <button
                  disabled={submitting}
                  style={{ background: "#8b221c" }}
                  type="submit"
                  className="px-4 py-2 text-sm font-medium border border-gray-800 text-white rounded-lg hover:bg-gray-100 transition"
                  >
                  Place Order ₹{totalPrice.toFixed(2)}
               </button>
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
