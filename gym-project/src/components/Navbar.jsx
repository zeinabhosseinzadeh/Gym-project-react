import { Link, useLocation } from "react-router-dom";
import { useState, useContext } from "react";
import { FiMenu, FiX, FiShoppingCart, FiCalendar } from "react-icons/fi";
import { CartContext } from "../context/CartContext"; 

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const { cartItems } = useContext(CartContext); 

  const itemCount = cartItems?.reduce((sum, i) => sum + (i.quantity || 0), 0) ?? 0;

  const navLinks = [
    { path: "/", label: "Home" },
    { path: "/about", label: "About" },
    { path: "/classes", label: "Classes" },
    { path: "/team", label: "Team" },
    { path: "/shop", label: "Shop" },
    { path: "/contact", label: "Contact" },
  ];

  return (
    <header className="fixed top-0 left-0 w-full bg-gray-900/95 backdrop-blur-sm text-white shadow-xl z-50 transition-colors duration-300">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link
          to="/"
          className="text-2xl font-extrabold tracking-wider text-yellow-400 hover:text-yellow-500 transition-all duration-300"
        >
          Champion Gym
        </Link>

        <nav className="hidden md:flex md:items-center md:gap-6">
          {navLinks.map((link, i) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={i}
                to={link.path}
                className={`relative px-3 py-2 text-sm font-medium transition-all duration-300 hover:text-yellow-400 ${
                  isActive ? "text-yellow-400 after:w-full" : "text-white"
                }`}
              >
                {link.label}
                <span className={`absolute left-0 -bottom-1 h-0.5 bg-yellow-400 transition-all duration-300 ${isActive ? "w-full" : "w-0"}`}></span>
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to="/cart"
            className="relative p-2 rounded-full hover:bg-gray-800 transition-transform transform hover:scale-110 duration-200"
            aria-label={`Shopping cart, ${itemCount} items`}
          >
            <FiShoppingCart size={20} />

            {itemCount > 0 && (
              <span className="absolute -top-1 -right-1 inline-flex items-center justify-center px-2 py-0.5 text-xs font-bold leading-none text-white bg-red-500 rounded-full">
                {itemCount}
              </span>
            )}
          </Link>

          <Link
            to="/reservation"
            className="p-2 rounded-full hover:bg-gray-800 transition-transform transform hover:scale-110 duration-200"
            aria-label="Reservation calendar"
          >
            <FiCalendar size={20} />
          </Link>

          <button
            className="md:hidden p-2 rounded-full hover:bg-gray-800 transition-transform transform hover:scale-110 duration-200"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </div>

      <div
        className={`md:hidden bg-gray-900 border-t border-gray-700 overflow-hidden transition-all duration-500 ${
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav className="flex flex-col px-6 py-4 gap-2">
          {navLinks.map((link, i) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={i}
                to={link.path}className={`block px-3 py-2 rounded-lg transition-all duration-300 ${
                  isActive ? "bg-yellow-500 text-gray-900" : "hover:bg-gray-800 hover:text-yellow-400 text-white"
                }`}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}