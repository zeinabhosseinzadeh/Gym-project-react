import { useState } from "react";

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section className="py-16 bg-gradient-to-br from-gray-100 via-white to-gray-200 relative">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-8 text-gray-900">
        Contact / Login
      </h2>

      <div className="max-w-md mx-auto px-4 relative">
        {/* Glowing circles */}
        <div className="absolute -top-12 -left-12 w-24 h-24 bg-yellow-200 rounded-full mix-blend-multiply filter blur-2xl opacity-30 animate-pulse"></div>
        <div className="absolute -bottom-12 -right-12 w-28 h-28 bg-yellow-300 rounded-full mix-blend-multiply filter blur-2xl opacity-20 animate-pulse"></div>

        <form
          onSubmit={handleSubmit}
          className="relative z-10 space-y-4 bg-white/90 backdrop-blur-lg border border-yellow-100 rounded-2xl shadow-2xl p-8"
        >
          <input
            type="text"
            placeholder="Full Name"
            required
            className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-300 focus:border-yellow-400 transition-all duration-300 hover:scale-105 hover:shadow-lg"
          />
          <input
            type="email"
            placeholder="Email"
            required
            className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-300 focus:border-yellow-400 transition-all duration-300 hover:scale-105 hover:shadow-lg"
          />
          <textarea
            placeholder="Your Message"
            required
            className="w-full p-3 border border-gray-300 rounded-xl h-28 resize-none focus:outline-none focus:ring-2 focus:ring-yellow-300 focus:border-yellow-400 transition-all duration-300 hover:scale-105 hover:shadow-lg"
          ></textarea>
          <button
            type="submit"
            className="w-full bg-yellow-400 text-black py-3 rounded-xl font-bold hover:bg-yellow-500 hover:scale-110 transition-transform duration-300 shadow-lg"
          >
            Send / Login
          </button>
          {submitted && (
            <p className="mt-3 bg-yellow-50 text-yellow-800 font-semibold text-center rounded-xl p-2 shadow-md animate-bounce">
              Your message has been sent successfully!
            </p>
          )}
        </form>
      </div>
    </section>
  );
}