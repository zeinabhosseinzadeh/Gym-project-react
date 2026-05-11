// BlogDetail.jsx
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";

const posts = [
  { id: 1, title: "10 Tips to Start Your Fitness Journey", date: "2025-01-15", content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget est ullamcorper ultricies. Curabitur a semper nunc. Vivamus lacinia tellus ut metus efficitur, nec pretium libero eleifend. Aliquam erat volutpat." },
  { id: 2, title: "Beginner’s Guide to Bodybuilding", date: "2025-02-01", content: "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Fusce ut elit sit amet turpis pretium pretium." },
  { id: 3, title: "5 Best Workouts for Strength", date: "2025-03-10", content: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Suspendisse potenti. Morbi sit amet augue sed mauris viverra tincidunt." },
];

export default function BlogDetail() {
  const { id } = useParams();
  const post = posts.find((p) => p.id === parseInt(id));

  if (!post) {
    return (
      <div className="py-20 text-center">
        <h2 className="text-3xl font-bold mb-4">Post Not Found</h2>
        <Link
          to="/blog"
          className="px-6 py-3 bg-yellow-400 text-black font-bold rounded-full hover:bg-yellow-500 transition"
        >
          Back to Blog
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      <motion.section
        className="bg-gradient-to-r from-black via-gray-900 to-gray-800 text-white py-32 text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <motion.h1 className="text-5xl md:text-6xl font-bold mb-4">
          {post.title}
        </motion.h1>
        <motion.p className="text-gray-300">{post.date}</motion.p>
      </motion.section>

      <motion.section
        className="max-w-3xl mx-auto py-16 px-6"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <p className="text-gray-700 text-lg leading-relaxed">{post.content}</p>
        <div className="mt-8 text-center">
          <Link
            to="/blog"
            className="px-6 py-3 bg-yellow-400 text-black font-bold rounded-full hover:bg-yellow-500 transition"
          >
            Back to Blog
          </Link>
        </div>
      </motion.section>
    </div>
  );
}