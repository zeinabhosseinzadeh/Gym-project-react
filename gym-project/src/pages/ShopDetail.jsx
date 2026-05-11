import { useEffect, useState, useContext } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { CartContext } from "../context/CartContext";
import { BASE_URL } from "../utils/api";
import fallbackImg from "../assets/images/trainer1.jpg";

function resolveImgPath(Image) {
  if (!Image) return null;
  if (Array.isArray(Image) && Image.length > 0)
    return Image[0]?.data?.attributes?.url || Image[0]?.attributes?.url || Image[0]?.url || null;
  if (Image?.data)
    return Image.data?.attributes?.url || Image.data[0]?.attributes?.url || null;
  return Image?.url || null;
}

export default function ShopDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`${BASE_URL}/api/shops?populate=*`);
        if (!res.ok) throw new Error(`Failed to fetch products: ${res.status}`);
        const data = await res.json();
        const all = Array.isArray(data.data) ? data.data : [];
        const found = all.find((p) => String(p.id) === String(id));

        if (!found) throw new Error("Product not found");

        const item = found.attributes || found;
        const img = resolveImgPath(item.Image);
        const imageUrl = img ? (img.startsWith("http") ? img : `${BASE_URL}${img}`) : fallbackImg;

        setProduct({
          id,
          title: item.Title || "Unnamed Product",
          desc: item.Description || "High quality fitness gear for champions.",
          price: item.Price || 49,
          image: imageUrl,
        });
      } catch (err) {
        setError(err.message || "Error loading product");
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) return <p className="text-center py-20 text-yellow-500">Loading...</p>;
  if (error) return <p className="text-center py-20 text-red-500">{error}</p>;

  return (
    <section className="min-h-screen bg-gray-50 py-20 px-6">
      <div className="max-w-6xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden">
        <div className="grid md:grid-cols-2 gap-10">
          <motion.div className="overflow-hidden" initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
            <img src={product.image} alt={product.title} className="w-full h-[500px] object-cover hover:scale-105 transition-transform duration-700" />
          </motion.div>

          <motion.div className="p-10 flex flex-col justify-center" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">{product.title}</h1>
            <p className="text-gray-600 leading-relaxed mb-6">{product.desc}</p>

            <p className="text-yellow-500 text-2xl font-bold mb-6">${product.price}</p>

            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => {
                  addToCart(product);
                  navigate("/cart");
                }}
                className="bg-yellow-500 text-black font-semibold px-8 py-3 rounded-full hover:bg-yellow-400 transition-all duration-300 shadow-md"
              >
                Add to Cart (${product.price})
              </button>

              <Link
                to="/shop"
                className="border border-gray-400 px-8 py-3 rounded-full text-gray-700 hover:bg-gray-100 transition"
              >
                Back to Shop
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}