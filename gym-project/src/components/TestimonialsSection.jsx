import { useState, useEffect } from "react";

const testimonials = [
  { id: 1, name: "Sarah W.", text: "Best gym I’ve ever been to! Highly recommended." },
  { id: 2, name: "James P.", text: "Professional trainers and amazing atmosphere." },
  { id: 3, name: "Emily R.", text: "Love the environment and the classes!" },
  { id: 4, name: "Michael L.", text: "Friendly staff and very motivating!" },
];

export default function TestimonialsSection() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-20 bg-gradient-to-b from-gray-800 via-gray-900 to-black relative">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-white">
        What Our Members Say
      </h2>

      <div className="overflow-hidden relative max-w-4xl mx-auto">
        <div
          className="flex transition-transform duration-700"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {testimonials.map((t, i) => {
            const isActive = i === index;
            const scale = isActive ? 1 : 0.85;
            const opacity = isActive ? 1 : 0.5;
            const shadow = isActive
              ? "shadow-[0_0_40px_rgba(255,255,0,0.5)]"
              : "shadow-lg";

            return (
              <div key={t.id} className="flex-shrink-0 w-full px-4">
                <div
                  className={`bg-black rounded-2xl p-8 text-center transform transition-all duration-700 ${shadow}`}
                  style={{ transform: `scale(${scale})`, opacity }}
                >
                  <p className="italic text-white text-lg">“{t.text}”</p>
                  <p className="mt-4 font-semibold text-yellow-400">- {t.name}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex justify-center gap-3 mt-6">
        {testimonials.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`w-3 h-3 rounded-full transition ${
              i === index ? "bg-yellow-400" : "bg-yellow-600/70"
            }`}
            aria-label={`Go to testimonial ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}