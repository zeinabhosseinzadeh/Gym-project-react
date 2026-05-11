// BlogSection.jsx
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const posts = [
  { id: 1, title: "10 Tips to Start Your Fitness Journey", date: "2025-01-15", content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit..." },
  { id: 2, title: "Beginner’s Guide to Bodybuilding", date: "2025-02-01", content: "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua..." },
  { id: 3, title: "5 Best Workouts for Strength", date: "2025-03-10", content: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris..." },
];

export default function BlogSection() {
  return (
    <section className="py-20 bg-gradient-to-br from-gray-100 via-white to-gray-200">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
        Latest Blog Posts
      </h2>
      <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8 px-6">
        {posts.map((p, i) => (
          <motion.div
            key={p.id}
            className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl transition transform hover:-translate-y-2"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
          >
            <h3 className="text-xl font-bold mb-2">{p.title}</h3>
            <p className="text-gray-500 mb-4">{p.date}</p>
            <Link
              to={`/blog/${p.id}`}
              className="inline-block px-5 py-2 bg-yellow-400 text-black font-bold rounded-full hover:bg-yellow-500 transition"
            >
              Read More
            </Link>
          </motion.div>
        ))}
      </div>
      <div className="text-center mt-12">
        <Link
          to="/blog"
          className="inline-block px-8 py-3 bg-black text-yellow-400 font-bold rounded-full hover:bg-gray-800 transition"
        >
          Visit Blog
        </Link>
      </div>
    </section>
  );
}