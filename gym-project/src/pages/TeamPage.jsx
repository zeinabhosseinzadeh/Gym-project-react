import { motion } from "framer-motion";

const team = [
  { id: 1, name: "Alex Johnson", role: "Bodybuilding Coach", img: "/src/assets/images/trainer1.jpg" },
  { id: 2, name: "Emma Smith", role: "Yoga Instructor", img: "/src/assets/images/trainer2.jpg" },
  { id: 3, name: "Michael Lee", role: "CrossFit Trainer", img: "/src/assets/images/trainer3.jpg" },
  { id: 4, name: "Sophia Davis", role: "Pilates Instructor", img: "/src/assets/images/trainer4.jpg" },
  { id: 5, name: "James Miller", role: "HIIT Trainer", img: "/src/assets/images/trainer5.jpg" },
  { id: 6, name: "Olivia Brown", role: "Zumba Instructor", img: "/src/assets/images/trainer6.jpg" },
];

export default function TeamPage() {
  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header */}
      <section className="relative bg-gradient-to-r from-black via-gray-900 to-gray-800 text-white py-32 text-center">
        <motion.h1
          className="text-5xl md:text-6xl font-bold"
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Meet Our Trainers
        </motion.h1>
        <motion.p
          className="mt-6 text-lg max-w-2xl mx-auto text-gray-300"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          Our team of professional trainers are here to help you achieve your fitness goals with passion and expertise.
        </motion.p>
      </section>

      {/* Team Grid */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <motion.h2
          className="text-3xl md:text-4xl font-bold text-center mb-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Our Team
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-10">
          {team.map((t, i) => (
            <motion.div
              key={t.id}
              className="bg-white rounded-2xl shadow-lg p-6 text-center hover:shadow-2xl transition transform hover:-translate-y-2"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
            >
              <img
                src={t.img}
                alt={t.name}
                className="w-28 h-28 rounded-full mx-auto mb-4 object-cover shadow-md border-4 border-yellow-400"
              />
              <h3 className="text-xl font-bold">{t.name}</h3>
              <p className="text-gray-600">{t.role}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Bottom Section - no button, just a message */}
      <section className="bg-yellow-400 text-black py-16 text-center">
        <motion.h2
          className="text-3xl md:text-4xl font-bold"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          “Train hard, stay consistent, and the results will follow.”
        </motion.h2>
      </section>
    </div>
  );
}