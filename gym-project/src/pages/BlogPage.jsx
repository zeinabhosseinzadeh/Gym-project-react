// BlogPage.jsx
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const posts = [
  { id: 1, title: "10 Tips to Start Your Fitness Journey", date: "2025-01-15", content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget est ullamcorper ultricies." },
  { id: 2, title: "Beginner’s Guide to Bodybuilding", date: "2025-02-01", content: "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam." },
  { id: 3, title: "5 Best Workouts for Strength", date: "2025-03-10", content: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat." },
];

export default function BlogPage() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <section className="relative bg-gradient-to-r from-black via-gray-900 to-gray-800 text-white py-32 text-center">
        <motion.h1
          className="text-5xl md:text-6xl font-bold"
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Our Blog
        </motion.h1>
        <motion.p
          className="mt-6 text-lg max-w-2xl mx-auto text-gray-300"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          Stay updated with our latest fitness tips, workouts, and nutrition guides.
        </motion.p>
      </section>

      <section className="py-20 px-6 max-w-7xl mx-auto">
        <motion.h2
          className="text-3xl md:text-4xl font-bold text-center mb-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Latest Articles
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-10">
          {posts.map((p, i) => (
            <motion.div
              key={p.id}
              className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl transition transform hover:-translate-y-2"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <h3 className="text-xl font-bold mb-2">{p.title}</h3>
              <p className="text-gray-500 mb-4">{p.date}</p>
              <p className="text-gray-600 mb-4">{p.content.slice(0, 100)}...</p>
              <Link
                to={`/blog/${p.id}`}
                className="px-6 py-2 bg-yellow-400 text-black font-bold rounded-full hover:bg-yellow-500 transition"
              >
                Read More
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* بخش پایانی ساده */}
      <section className="bg-yellow-400 text-black py-16 text-center">
        <motion.h2
          className="text-3xl md:text-4xl font-bold"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Thank you for visiting our blog!
        </motion.h2>
        <motion.p
          className="mt-4 text-lg text-black/80"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          We hope you find useful tips and enjoy reading our articles.
        </motion.p>
      </section>
    </div>
  );
}