import { useEffect, useState, useContext } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { CartContext } from "../context/CartContext";
import { BASE_URL } from "../utils/api";
import fallbackImg from "../assets/images/trainer1.jpg";

const STATIC_DETAILS = [
  {
    desc: "Boost your power and strength with this high-intensity workout designed to push your limits.",
    price: 49,
    duration: "60 minutes",
    level: "Intermediate",
    schedule: "Mon / Wed / Fri",
    trainer: "John Carter",
    trainerRole: "Strength Coach",
  },
  {
    desc: "Calm your mind and body with guided yoga sessions focused on balance, flexibility, and peace.",
    price: 35,
    duration: "45 minutes",
    level: "Beginner",
    schedule: "Tue / Thu",
    trainer: "Emily Smith",
    trainerRole: "Yoga Instructor",
  },
  {
    desc: "Explosive and energetic! Train like a pro athlete with our CrossFit-style workouts.",
    price: 59,
    duration: "75 minutes",
    level: "Advanced",
    schedule: "Mon to Sat",
    trainer: "Michael Johnson",
    trainerRole: "CrossFit Coach",
  },
];

function resolveImgPath(Image) {
  if (!Image) return null;
  if (Array.isArray(Image) && Image.length > 0)
    return Image[0]?.url || Image[0]?.attributes?.url || null;
  if (Image?.data)
    return (
      Image.data[0]?.attributes?.url || Image.data?.attributes?.url || null
    );
  return Image?.url || null;
}

function normalizeItem(obj) {
  return obj?.attributes || obj || {};
}

export default function ClassDetail() {
  const { id } = useParams();
  const [classData, setClassData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate();

  // ✅ دقیقا همان fetch مثل ClassesSection
  useEffect(() => {
    const fetchClass = async () => {
      try {
        const res = await fetch(`${BASE_URL}/api/classess?populate=*`);
        if (!res.ok) throw new Error(`Failed to fetch classes: ${res.status}`);
        const data = await res.json();

        const classesArray = Array.isArray(data.data) ? data.data : [];
        const currentClass = classesArray.find(
          (c) => String(c.id) === String(id)
        );

        if (currentClass) {
          const item = normalizeItem(currentClass);
          const imgPath = resolveImgPath(item?.Image || item?.image);
          const imageUrl =
            imgPath && typeof imgPath === "string"
              ? imgPath.startsWith("http")
                ? imgPath
                : `${BASE_URL}${imgPath}`
              : fallbackImg;
          const title =
            item?.Title || item?.title || item?.Name || "Untitled Class";

          const extra =
            STATIC_DETAILS[id % STATIC_DETAILS.length] || STATIC_DETAILS[0];

          setClassData({
            id,
            title,
            image: imageUrl,
            ...extra,
          });
        } else {
          setError("Class not found.");
        }
      } catch (err) {
        console.error("Error fetching class:", err);
        setError(err.message || "Unknown error");
      } finally {
        setLoading(false);
      }
    };
    fetchClass();
  }, [id]);

  if (loading)
    return (
      <p className="text-center py-20 text-yellow-500 text-lg">Loading...</p>
    );

  if (error)
    return (
      <p className="text-center py-20 text-red-500 text-lg">{error}</p>
    );if (!classData)
    return (
      <p className="text-center py-20 text-gray-500 text-lg">
        No class found.
      </p>
    );

  return (
    <section className="min-h-screen bg-gray-50 py-20 px-6">
      <div className="max-w-6xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden">
        <div className="grid md:grid-cols-2 gap-10">
          <motion.div
            className="overflow-hidden"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <img
              src={classData.image}
              alt={classData.title}
              className="w-full h-[500px] object-cover hover:scale-105 transition-transform duration-700"
            />
          </motion.div>

          <motion.div
            className="p-10 flex flex-col justify-center"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              {classData.title}
            </h1>
            <p className="text-gray-600 leading-relaxed mb-6">
              {classData.desc}
            </p>

            <div className="grid grid-cols-2 gap-4 text-gray-700 mb-8">
              <p>
                <span className="font-semibold text-yellow-500">💰 Price:</span>{" "}
                ${classData.price}
              </p>
              <p>
                <span className="font-semibold text-yellow-500">⏰ Duration:</span>{" "}
                {classData.duration}
              </p>
              <p>
                <span className="font-semibold text-yellow-500">🏋️ Level:</span>{" "}
                {classData.level}
              </p>
              <p>
                <span className="font-semibold text-yellow-500">📅 Schedule:</span>{" "}
                {classData.schedule}
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => {
                  addToCart({
                    id: classData.id,
                    title: classData.title,
                    price: classData.price,
                    image: classData.image,
                  });
                  navigate("/cart");
                }}
                className="bg-yellow-500 text-black font-semibold px-8 py-3 rounded-full hover:bg-yellow-400 transition-all duration-300 shadow-md"
              >
                Book & Pay (${classData.price})
              </button>

              <Link
                to="/classes"
                className="border border-gray-400 px-8 py-3 rounded-full text-gray-700 hover:bg-gray-100 transition"
              >
                Back to Classes
              </Link>
            </div>
          </motion.div>
        </div>

        {/* مربی */}
        <div className="p-10 border-t mt-10 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <img
              src={classData.image}
              alt={classData.trainer}
              className="w-48 h-48 object-cover rounded-full border-4 border-yellow-500 shadow-xl mx-auto"
            />
          </div>
          <div className="text-center md:text-left">
            <h2 className="text-2xl font-semibold text-gray-800">
              Your Trainer: {classData.trainer}
            </h2>
            <p className="text-gray-600">{classData.trainerRole}</p>
            <p className="mt-3 text-gray-500 text-sm">
              With years of experience, {classData.trainer} helps you achieve
              your fitness goals with dedication and passion.
            </p>
          </div>
        </div>

        <div className="p-10 bg-yellow-50 mt-10 rounded-b-3xl text-center text-gray-800"></div><h3 className="text-2xl font-bold mb-3">🔥 Keep Moving Forward</h3>
          <p className="max-w-3xl mx-auto">
            Every workout brings you one step closer to your strongest self.
          </p>
        </div>
    </section>
  );
}