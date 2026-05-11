import { useEffect, useState, useContext } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { AuthContext } from "../context/AuthContext";

import s1 from "../assets/images/slider1.jpg";
import s2 from "../assets/images/slider2.jpg";
import s3 from "../assets/images/slider3.jpg";
import s4 from "../assets/images/slider4.jpg";

const slides = [
  { img: s1, title: "Build Your Body", subtitle: "Strong With Champion Gym" },
  { img: s2, title: "Grow Your Strength", subtitle: "With Our Trainers" },
  { img: s3, title: "Feel Comfortable", subtitle: "In a Unique Place" },
  { img: s4, title: "Be Relax And Cool", subtitle: "Enjoy Yourself" },
];

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const { user } = useContext(AuthContext); 

  useEffect(() => {
    const timer = setInterval(() => {
      next();
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const prev = () => {
    setDirection(-1);
    setIndex((i) => (i - 1 + slides.length) % slides.length);
  };

  const next = () => {
    setDirection(1);
    setIndex((i) => (i + 1) % slides.length);
  };

  return (
    <section className="relative h-[75vh] md:h-[90vh] overflow-hidden">
      <AnimatePresence initial={false} custom={direction}>
        <motion.div
          key={index}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 1, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <img
            src={slides[index].img}
            alt={slides[index].title}
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="px-6 text-center text-white max-w-3xl"
            >
              <h1 className="text-4xl md:text-6xl font-extrabold drop-shadow-lg">
                {slides[index].title}
              </h1>
              <p className="mt-4 text-lg md:text-2xl font-light">
                {slides[index].subtitle}
              </p>

              <div className="mt-8 flex flex-col items-center gap-4">
                {user ? (
                  <>
                    <p className="text-lg md:text-xl font-medium text-yellow-400">
                      👋 Welcome, {user.username || user.email}!
                    </p>
                    <Link
                      to="/logout"
                      className="inline-block bg-red-500 hover:bg-red-600 px-8 py-3 rounded-full text-white font-semibold text-lg shadow-lg transition-all duration-300 transform hover:scale-105"
                    >
                      Logout
                    </Link>
                  </>
                ) : (
                  <Link
                    to="/login"
                    className="inline-block bg-yellow-500 hover:bg-yellow-600 px-8 py-3 rounded-full text-gray-900 font-semibold text-lg shadow-lg transition-all duration-300 transform hover:scale-105"
                  >
                    Join Now
                  </Link>
                )}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>

      <button
        onClick={prev}
        aria-label="Previous"
        className="absolute left-6 top-1/2 -translate-y-1/2 bg-gray-900/50 hover:bg-yellow-500/80 text-white hover:text-gray-900 w-12 h-12 flex items-center justify-center rounded-full text-2xl shadow-lg transition-all duration-300"

>
        ‹
      </button>
      <button
        onClick={next}
        aria-label="Next"
        className="absolute right-6 top-1/2 -translate-y-1/2 bg-gray-900/50 hover:bg-yellow-500/80 text-white hover:text-gray-900 w-12 h-12 flex items-center justify-center rounded-full text-2xl shadow-lg transition-all duration-300"
      >
        ›
      </button>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => {
              setDirection(i > index ? 1 : -1);
              setIndex(i);
            }}
            className={`w-4 h-4 rounded-full transition-all duration-300 ${
              i === index
                ? "bg-yellow-500 scale-125 shadow-lg"
                : "bg-white/50 hover:bg-yellow-400"
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}

const slideVariants = {
  enter: (direction) => ({
    x: direction > 0 ? 200 : -200,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction) => ({
    x: direction > 0 ? -200 : 200,
    opacity: 0,
  }),
};