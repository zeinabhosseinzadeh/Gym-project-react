import { useEffect, useState, useContext } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { BASE_URL } from "../utils/api";

function resolveImgPath(Image) {
  if (!Image) return null;
  if (Array.isArray(Image) && Image.length > 0)
    return Image[0]?.url || Image[0]?.attributes?.url || null;
  if (Image?.data)
    return Image.data[0]?.attributes?.url || Image.data?.attributes?.url || null;
  return Image?.url || null;
}

function normalizeItem(obj) {
  return obj?.attributes || obj || {};
}

export default function ClassesPage() {
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchClasses = async () => {
      try {
        const res = await fetch(`${BASE_URL}/api/classess?populate=*`);
        if (!res.ok) throw new Error("Failed to fetch classes");
        const data = await res.json();
        setClasses(data.data || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchClasses();
  }, []);

  if (loading) return <p className="text-center py-20">Loading...</p>;
  if (error) return <p className="text-center py-20 text-red-500">{error}</p>;

  return (
    <div className="bg-white min-h-screen text-gray-900">
      <section className="py-28 text-center bg-gray-50 shadow-md">
        <motion.h1
          className="text-5xl font-extrabold text-yellow-600"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Explore Our Classes
        </motion.h1>
        <motion.p
          className="mt-4 text-gray-600 max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          Choose from a variety of classes designed for every fitness level.
        </motion.p>
      </section>

      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-10">
          {classes.map((c, i) => {
            const item = normalizeItem(c);
            const imageUrl = resolveImgPath(item?.Image || item?.image);
            const title = item?.Name || item?.Name || "Untitled";
            const desc = (item?.Description || "").replace(/(^"|"$)/g, "");
            const price = item?.Price || null;

            return (
              <motion.div
                key={c.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl overflow-hidden transition-transform duration-300 hover:-translate-y-2"
              >
                <Link to={`/classes/${c.id}`}>
                  {imageUrl ? (
                    <img
                      src={`${BASE_URL}${imageUrl}`}
                      alt={title}
                      className="w-full h-56 object-cover"
                    />
                  ) : (
                    <div className="w-full h-56 bg-gray-100 flex items-center justify-center">
                      No Image
                    </div>
                  )}
                </Link>

                <div className="p-6 text-center">
                  <h3 className="text-xl font-bold mb-1 text-gray-900">{title}</h3>
                  <p className="text-gray-600 text-sm mb-3">{desc}</p>
                  <p className="text-yellow-600 font-semibold text-lg mb-5">
                    {price ? `$${price}` : ""}
                  </p><button
                    onClick={() => {
                      addToCart({ id: c.id, title, price, image: imageUrl });
                      navigate("/cart");
                    }}
                    className="bg-black text-yellow-400 font-bold px-5 py-2 rounded-full hover:bg-gray-900 transition-all duration-300"
                  >
                    {price ? `Book ($${price})` : "Add to Cart"}
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>
    </div>
  );
}