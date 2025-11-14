import React, { useState, useMemo } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CategoryFilter from "../components/CategoryFilter";
import FoodCard from "../components/FoodCard";
import FoodData from "../data/FoodData.js";
import toast, { Toaster } from "react-hot-toast";
import { useSelector } from "react-redux";
import { Scrollbars } from "react-custom-scrollbars-2";
import { Link } from "react-router-dom";
import CartItems from "../components/CartItems";

const Menu = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Unique categories
  const categories = useMemo(() => {
    const uniqueCategories = [...new Set(FoodData.map((food) => food.category))];
    return ["All", ...uniqueCategories.sort()];
  }, []);

  // Filter foods
  const filteredFoods = useMemo(() => {
    if (selectedCategory === "All") return FoodData;
    return FoodData.filter((food) => food.category === selectedCategory);
  }, [selectedCategory]);

  const handleToast = (name) => toast.success(`Added ${name} to cart`);
  const cartItems = useSelector((state) => state.cart.cart);
  const totalPrice = cartItems.reduce((total, item) => total + item.qty * item.price, 0);

  return (
    <>
      <Navbar />
      <Toaster position="top-center" reverseOrder={false} />

      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 pt-24">
        <div className="container mx-auto px-3 sm:px-6 lg:px-10 py-6 sm:py-10">
          {/* Header */}
          <div className="text-center mb-6 sm:mb-10">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 mb-3 sm:mb-5 tracking-tight">
              Our <span className="text-blue">Menu</span>
            </h1>
            <p className="text-gray-600 text-base sm:text-lg lg:text-xl max-w-2xl mx-auto">
              Discover our delicious range of food items crafted just for you
            </p>
          </div>

          {/* Sidebar (left) + Main Content (middle) + Cart (right) */}
          <div className="flex flex-row gap-4">
            {/* Sidebar - always left */}
            <aside
              className="
                w-28 
                sm:w-40 
                md:w-56 
                lg:w-64 
                xl:w-72
                bg-white 
                rounded-2xl 
                shadow-lg 
                p-3 
                sticky 
                top-20 
                h-[calc(100vh-100px)] 
                overflow-y-1
              "
            >
              <CategoryFilter
                categories={categories}
                selectedCategory={selectedCategory}
                onCategoryChange={setSelectedCategory}
              />
            </aside>

            {/* Main Content - middle */}
            <main className="flex-1">
              <div className="text-center mb-6 sm:mb-8">
                <h2 className="text-xl sm:text-2xl lg:text-3xl font-semibold text-gray-800">
                  {selectedCategory === "All"
                    ? "All Food Items"
                    : `${selectedCategory} Items`}
                  <span className="text-gray-500 text-sm sm:text-base ml-2">
                    ({filteredFoods.length} items)
                  </span>
                </h2>
              </div>

              {filteredFoods.length > 0 ? (
                <div
                  className="
                    grid 
                    grid-cols-1 
                    sm:grid-cols-2 
                    md:grid-cols-2 
                    lg:grid-cols-3 
                    xl:grid-cols-3 
                    gap-4 
                    sm:gap-6
                  "
                >
                  {filteredFoods.map((food) => (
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
              ) : (
                <div className="flex justify-center items-center py-16">
                  <p className="text-gray text-lg font-medium">
                    No items found in this category.
                  </p>
                </div>
              )}
            </main>

            {/* Right Cart Sidebar */}
            <aside
              className="
                hidden border md:block w-72 lg:w-80
                bg-white rounded-2xl shadow-lg p-4 sticky top-28 h-[calc(100vh-120px)]
                z-20
              "
            >
              <h3 className="text-lg font-semibold mb-3">Your Order</h3>
              <Scrollbars style={{ height: "calc(100% - 120px)" }} autoHide>
                {cartItems.length > 0 ? (
                  <div className="pr-1">
                    {cartItems.map((food) => (
                      <CartItems key={food.id} {...food} />
                    ))}
                  </div>
                ) : (
                  <div className="flex items-center justify-center h-full text-gray-500 text-sm">
                    No items yet
                  </div>
                )}
              </Scrollbars>
              <div className="mt-3 border-t pt-3">
                <div className="flex justify-between text-sm font-semibold">
                  <span>Total</span>
                  <span className="text-orange-600">₹{totalPrice.toFixed(2)}</span>
                </div>
                <div className="mt-2">
                  <Link to="/cart">
                    <button
                    style={{ background: "#8b221c" }}
                      disabled={cartItems.length === 0}
                      className="px-4 py-2 text-sm font-medium border border-gray-800 text-white w-full rounded-lg hover:bg-gray-100 transition"
                      >
                      Go to Cart
                    </button>
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>

      {/* Mobile bottom bar cart summary */}
      {cartItems.length > 0 && (
        <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t shadow-lg z-30">
          <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
            <div className="font-semibold">Total: <span className="text-orange-600">₹{totalPrice.toFixed(2)}</span></div>
            <Link to="/cart">
  <button
    style={{ background: "#8b221c" }}
    className="px-4 py-2 bg-orange-600 rounded-lg"
  >
    Go to Cart
  </button>
</Link>


          </div>
        </div>
      )}

      {/* <Footer /> */}
    </>
  );
};

export default Menu;
