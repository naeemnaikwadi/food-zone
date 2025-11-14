import React, { useState } from "react";
import { ArrowRight } from "lucide-react";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const SignIn = () => {
   const [username, setUsername] = useState("");
   const [password, setPassword] = useState("");
   const [loading, setLoading] = useState(false);

   const onSubmit = async (e) => {
      e.preventDefault();
      setLoading(true);
      try {
         const baseURL = import.meta.env.VITE_API_BASE_URL || "http://localhost:7000";
         await axios.post(`${baseURL}/api/auth/seed`);
         const { data } = await axios.post(`${baseURL}/api/auth/login`, { username, password });
         localStorage.setItem("admin_token", data.token);
         window.location.href = "/admin";
      } catch (err) {
         toast.error(err?.response?.data?.error || "Login failed");
      } finally {
         setLoading(false);
      }
   };

   return (
      <>
         <Navbar />
         <Toaster position="top-center" />

         <section>
            <div className="grid grid-cols-1 lg:grid-cols-2">
               <div className="flex items-center justify-center px-4 py-10 sm:px-6 sm:py-16 lg:px-8 lg:py-24">
                  <div className="xl:mx-auto xl:w-full xl:max-w-sm 2xl:max-w-md">
                     <h2 className="text-3xl font-bold leading-tight text-black sm:text-4xl">
                        Owner Login
                     </h2>
                     <p className="mt-2 text-sm text-gray-600">
                        Default credentials: <span className="font-semibold">owner / owner123</span>
                     </p>
                     <form onSubmit={onSubmit} className="mt-8">
                        <div className="space-y-5">
                           <div>
                              <label
                                 htmlFor="username"
                                 className="text-base font-medium text-gray-900">
                                 Username
                              </label>
                              <div className="mt-2">
                                 <input
                                    id="username"
                                    className="flex w-full h-10 px-3 py-2 text-sm bg-transparent border border-gray-300 rounded-md placeholder:text-gray-400 disabled:cursor-not-allowed disabled:opacity-50"
                                    type="text"
                                    value={username}
                                    onChange={(e)=>setUsername(e.target.value)}
                                    placeholder="Username" />
                              </div>
                           </div>
                           <div>
                              <div className="flex items-center justify-between">
                                 <label
                                    htmlFor="password"
                                    className="text-base font-medium text-gray-900">
                                    Password
                                 </label>
                              </div>
                              <div className="mt-2">
                                 <input
                                    id="password"
                                    className="flex w-full h-10 px-3 py-2 text-sm bg-transparent border border-gray-300 rounded-md placeholder:text-gray-400 disabled:cursor-not-allowed disabled:opacity-50"
                                    type="password"
                                    value={password}
                                    onChange={(e)=>setPassword(e.target.value)}
                                    placeholder="Password" />
                              </div>
                           </div>
                           <div>
                              <button
                                 disabled={loading}
                                 type="submit"
                                 className="inline-flex w-full items-center justify-center rounded-md bg-blue px-3.5 py-2.5 font-semibold leading-7 text-white hover:opacity-90">
                                 Get started
                                 <ArrowRight className="ml-2" size={16} />
                              </button>
                           </div>
                        </div>
                     </form>
                  </div>
               </div>
               <div className="w-full h-full">
                  <img
                     className="object-cover w-full h-full mx-auto rounded-md"
                     src="https://images.unsplash.com/photo-1630673245362-f69d2b93880e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1740&q=80"
                     alt=""
                  />
               </div>
            </div>
         </section>

         <Footer />
      </>
   );
};

export default SignIn;
