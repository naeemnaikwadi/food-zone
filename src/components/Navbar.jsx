import React from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { FaShoppingCart } from "react-icons/fa";
import logo from "../assets/images/logo-removebg-preview.png";

const Navbar = () => {
  const menuItems = [
    { name: "Home", href: "/" },
    { name: "Menu", href: "/Menu" },
    { name: "About", href: "/about" },
  ];

  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full bg-white shadow-md z-50">
      <div className="flex items-center justify-between px-4 py-3 mx-auto max-w-7xl sm:px-6 lg:px-10">
        
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-2">
  <img
    src={logo}
    alt="logo"
    className="w-14 h-14 sm:w-12 sm:h-12 object-contain"
  />
</Link>

        {/* Desktop Menu */}
        <div className="hidden lg:flex lg:items-center lg:space-x-10">
          {menuItems.map((item) => (
            <Link
              key={item.name}
              to={item.href}
              className="text-sm font-semibold text-gray-700 transition-colors duration-200 hover:text-yellow-500"
            >
              {item.name}
            </Link>
          ))}
        </div>

        {/* Right Section */}
        <div className="flex items-center space-x-4">
          {/* Cart */}
          <Link to="/cart" className="relative">
            <FaShoppingCart className="text-xl sm:text-2xl text-gray-700 hover:text-yellow-500 transition" />
            {/* Example badge */}
            <span className="absolute -top-2 -right-2 flex items-center justify-center w-4 h-4 text-xs font-bold text-white bg-red-500 rounded-full">
              2
            </span>
          </Link>

          {/* Sign in */}
          

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 text-gray-700 rounded-md hover:bg-gray-100 transition"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-white shadow-md border-t border-gray-200">
          <div className="flex flex-col px-4 pt-4 pb-6 space-y-3">
            {menuItems.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                onClick={() => setIsMenuOpen(false)}
                className="px-3 py-2 text-sm font-medium text-gray-800 rounded-md hover:bg-gray-100 transition"
              >
                {item.name}
              </Link>
            ))}

            <Link to="/signIn" onClick={() => setIsMenuOpen(false)}>
              <button className="w-full px-4 py-2 mt-2 text-sm font-semibold text-black rounded-lg bg-yellow-400 hover:bg-black hover:text-white transition">
                Sign in
              </button>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
