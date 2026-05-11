import { useEffect, useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { BASE_URL } from "../utils/api";

function resolveImgPath(Image) {
  if (!Image) return null;
  if (Array.isArray(Image) && Image.length > 0)
    return Image[0]?.url || Image[0]?.attributes?.url || null;
  if (Image?.data) return Image.data?.attributes?.url || Image.data?.url || null;
  return Image?.url || null;
}

export default function ShopSection() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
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
        setError(err.message || "Unknown error");
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  if (loading) return <p className="text-center py-20">Loading...</p>;
  if (error) return <p className="text-center text-red-500 py-20">{error}</p>;

  return (
    <section className="py-20 bg-gradient-to-br from-gray-100 via-white to-gray-200 text-white">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-yellow-400">
        Shop Our Gear
      </h2>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto px-6">
        {products.map((p) => {
          const item = p?.attributes || p;
          const imgPath = resolveImgPath(item?.Image);
          const imageUrl = imgPath?.startsWith("http")
            ? imgPath
            : `${BASE_URL}${imgPath}`;
          const title = item?.Title || "Unnamed";
          const price = item?.Price ?? 0;

          return (
            <div
              key={p.id}
              className="bg-white text-black rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
            >
              {imageUrl ? (
                <img src={imageUrl} alt={title} className="w-full h-56 object-cover" />
              ) : (
                <div className="w-full h-56 bg-gray-200 flex items-center justify-center text-gray-500">
                  No Image
                </div>
              )}

              <div className="p-6 text-center">
                <h3 className="text-xl font-bold">{title}</h3>
                <p className="text-yellow-500 font-semibold mt-2">${price}</p>
                <div className="mt-4 flex flex-col gap-3">
                  <button
                    onClick={() => {
                      addToCart({ id: p.id, title, price, image: imageUrl });
                      navigate("/cart");
                    }}
                    className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold py-2 rounded-full transition"
                  >
                    Add to Cart
                  </button>
                  <Link
                    to={`/shop/${p.id}`}
                    className="text-sm font-semibold text-gray-700 hover:text-black"
                  >
                    View Details →
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="text-center mt-12">
        <Link
          to="/shop"
          className="inline-block bg-yellow-500 text-black font-bold px-6 py-3 rounded-full hover:bg-yellow-600 transition"
        >
          See More
        </Link>
      </div>
    </section>
  );
}