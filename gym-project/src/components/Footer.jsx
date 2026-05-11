import { Link } from "react-router-dom";
import { FiFacebook, FiInstagram, FiTwitter, FiYoutube } from "react-icons/fi";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaArrowUp } from "react-icons/fa";

function SocialIcon({ Icon, name, url }) {
  const [showToast, setShowToast] = useState(false);

  const handleClick = (e) => {
    e.preventDefault();
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2000);
  };

  return (
    <div className="relative inline-block">
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="p-2 rounded-full hover:text-yellow-400 transition transform hover:scale-110"
        onClick={handleClick}
      >
        <Icon size={24} />
      </a>

      <AnimatePresence>
        {showToast && (
          <motion.div
            className="absolute -top-12 left-1/2 -translate-x-1/2 bg-yellow-400 text-black px-3 py-1 rounded shadow-lg text-sm"
            initial={{ opacity: 0, y: -10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.9 }}
            transition={{ duration: 0.3 }}
          >
            {`Opening ${name}...`}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Footer() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowBackToTop(window.scrollY > 300);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleBackToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  const links = ["Home", "About", "Classes", "Team", "Contact", "Shop"];

  return (
    <footer className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-gray-200 w-full relative">
      {/* MAIN FOOTER */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 py-8 grid md:grid-cols-3 gap-8 border-b border-gray-700">
        
        {/* LOGO + DESC */}
        <div className="flex flex-col gap-3 border-r border-gray-700 pr-6">
          <h1 className="text-2xl font-bold text-yellow-400 mb-2">Champion Gym</h1>
          <p className="text-gray-400 text-sm leading-relaxed">
            Train hard, stay strong, and achieve your goals with us. Join today!
          </p>
          <div className="flex gap-3 mt-2">
            {[{Icon: FiFacebook, name:"Facebook"}, {Icon: FiInstagram, name:"Instagram"}, {Icon: FiTwitter, name:"Twitter"}, {Icon: FiYoutube, name:"YouTube"}].map((item, idx) => (
              <SocialIcon key={idx} Icon={item.Icon} name={item.name} url="#" />
            ))}
          </div>
        </div>

        {/* QUICK LINKS */}
        <div className="flex flex-col items-center border-r border-gray-700 px-6">
          <h4 className="text-lg font-semibold mb-3">Quick Links</h4>
          <ul className="flex flex-wrap justify-center gap-4 text-sm">
            {links.map((link) => (
              <li key={link}>
                <Link to={link === "Home" ? "/" : `/${link.toLowerCase()}`} className="hover:text-yellow-400 transition-colors">
                  {link}
                </Link>
              </li>
            ))}
          </ul>
          <p className="text-gray-400 text-xs mt-4 text-center leading-snug">
            Your trusted gym for fitness and wellness – every step of the way.
          </p>
        </div>

        {/* CONTACT + HOURS */}
        <div className="flex flex-col gap-2 pl-6">
          <h4 className="text-lg font-semibold mb-3">Contact & Hours</h4>
          <p className="text-sm">123 Champion Street</p>
          <p className="text-sm">Gym City, GC 12345</p><p className="text-sm">Email: info@championgym.com</p>
          <p className="text-sm">Phone: +1 234 567 890</p>
          <p className="text-sm"><strong>Mon – Fri:</strong> 06:00 AM – 10:00 PM</p>
          <p className="text-sm"><strong>Sat – Sun:</strong> 08:00 AM – 06:00 PM</p>
        </div>
      </div>

      {/* COPYRIGHT */}
      <div className="border-t border-gray-700 mt-6">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 py-4 text-center text-gray-400 text-sm">
          &copy; {new Date().getFullYear()} Designed By Zeinab Hosseinzadeh. All rights reserved.
        </div>
      </div>

      {/* BACK TO TOP */}
      {showBackToTop && (
        <button 
          onClick={handleBackToTop} 
          className="fixed bottom-5 right-5  bg-yellow-400 text-black p-3 border-2 border-black cursor-pointer rounded-sm shadow-lg hover:bg-yellow-500 transition-colors z-50"
        >
          <FaArrowUp />
        </button>
      )}
    </footer>
  );
}