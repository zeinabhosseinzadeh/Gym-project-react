import { useEffect, useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { CartContext } from "../context/CartContext";
import { BASE_URL } from "../utils/api";

function resolveImgPath(Image) {
  if (!Image) return null;
  if (Array.isArray(Image) && Image.length > 0)
    return Image[0]?.url || Image[0]?.attributes?.url || null;
  if (Image?.data) return Image.data?.attributes?.url || Image.data?.url || null;
  return Image?.url || null;
}

export default function ShopPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch(`${BASE_URL}/api/shops?populate=*`);
        if (!res.ok) throw new Error(`Failed to fetch products: ${res.status}`);
        const data = await res.json();
        setProducts(Array.isArray(data.data) ? data.data : []);
      } catch (err) {
        console.error("Error fetching products:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  if (loading) return <p className="text-center py-20">Loading...</p>;

  return (
    <div className="bg-white min-h-screen">
      <section className="bg-gradient-to-r from-black via-gray-900 to-black text-yellow-400 py-28 text-center">
        <motion.h1
          className="text-5xl font-extrabold"
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Champion Gym Shop
        </motion.h1>
        <p className="mt-4 text-gray-300 text-lg">
          Top-quality fitness gear to power your training.
        </p>
      </section>

      <section className="py-20 max-w-7xl mx-auto px-6">
        <motion.h2
          className="text-3xl font-bold text-center mb-12 text-gray-900"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          Our Products
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-10">
          {products.map((p, i) => {
            const item = p?.attributes || p;
            const imgPath = resolveImgPath(item?.Image);
            const imageUrl = imgPath?.startsWith("http")
              ? imgPath
              : `${BASE_URL}${imgPath}`;
            const title = item?.Title || "Unnamed";
            const price = item?.Price ?? 0;

            return (
              <motion.div
                key={p.id}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition-all"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
              >
                {imageUrl ? (
                  <img
                    src={imageUrl}
                    alt={title}
                    className="w-full h-60 object-cover"
                  />
                ) : (
                  <div className="w-full h-60 bg-gray-100 flex items-center justify-center text-gray-500">
                    No Image
                  </div>
                )}

                <div className="p-6 text-center">
                  <h3 className="text-xl font-bold text-gray-900">{title}</h3>
                  <p className="text-yellow-500 font-semibold text-lg mt-2">
                    ${price}
                  </p>
                  <p className="text-gray-600 text-sm mt-2 line-clamp-2">
                    {item?.Description || "High-quality fitness gear for you."}
                  </p><div className="mt-5 flex flex-col gap-3 items-center">
                    <button
                      onClick={() => {
                        addToCart({ id: p.id, title, price, image: imageUrl });
                        navigate("/cart");
                      }}
                      className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold px-5 py-2 rounded-full transition w-40"
                    >
                      Add to Cart
                    </button>

                    {/* ✅ دکمه لینک به دیتیل */}
                    <Link
                      to={`/shop/${p.id}`}
                      className="text-gray-700 hover:text-black font-semibold text-sm underline"
                    >
                      View Details →
                    </Link>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>
    </div>
  );
}