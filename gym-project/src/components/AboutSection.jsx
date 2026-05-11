import { Link } from "react-router-dom";
import aboutImg from "../assets/images/about.jpg";

export default function AboutSection() {
  return (
    <section className="relative py-20 bg-gradient-to-br from-gray-100 via-white to-gray-200">
      <div className="absolute inset-0 bg-gray-100/40"></div>

      <div className="relative container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
        {/* متن */}
        <div>
          <p className="text-2xl text-yellow-500 font-bold">About Us</p>
          <h2 className="text-4xl font-bold mt-2 text-gray-900">
            WELCOME TO <span className="text-yellow-500">CHAMPION GYM</span>
          </h2>
          <p className="mt-4 text-gray-700 leading-relaxed">
            Diam dolor diam ipsum tempor sit. Clita erat ipsum et lorem stet
            labore lorem sit clita duo justo magna dolore. Tempor sit lorem sit
            magna ipsum duo. Join our family and achieve your best shape ever.
          </p>

          <div className="mt-6 bg-white/90 border-l-4 border-yellow-500 p-6 rounded-xl shadow-md">
            <p className="font-semibold text-gray-800 text-lg">Why Choose Us?</p>
            <p className="text-gray-600 text-sm mt-2">
              Certified trainers, personal guidance, and advanced gym facilities
              tailored for your fitness journey.
            </p>
          </div>

          <Link
            to="/about"
            className="mt-8 inline-block bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-8 py-3 rounded-full shadow-lg transition-transform duration-300 hover:scale-105"
          >
            About Me!
          </Link>
        </div>

        {/* تصویر */}
        <div className="relative">
          <div className="absolute inset-0 bg-yellow-400/20 rounded-2xl blur-2xl -z-10"></div>
          <img
            src={aboutImg}
            alt="About"
            className="w-full h-96 object-cover rounded-2xl shadow-xl hover:scale-105 transition-transform duration-500"
          />
        </div>
      </div>
    </section>
  );
}