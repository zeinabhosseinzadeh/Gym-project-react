import { useEffect, useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { BASE_URL } from "../utils/api";

function resolveImgPath(Image) {
  if (!Image) return null;
  if (Array.isArray(Image) && Image.length > 0) {
    const first = Image[0];
    return (
      first?.data?.attributes?.url ||
      first?.attributes?.url ||
      first?.url ||
      (typeof first === "string" ? first : null)
    );
  }
  if (Image?.data) {
    const d = Image.data;
    if (Array.isArray(d) && d.length > 0) {
      const f = d[0];
      return f?.attributes?.url || f?.url || null;
    }
    return d?.attributes?.url || Image?.attributes?.url || Image?.url || null;
  }
  if (typeof Image === "object")
    return Image?.attributes?.url || Image?.url || null;
  if (typeof Image === "string") return Image;
  return null;
}

function normalizeItem(obj) {
  if (!obj) return {};
  return obj?.attributes || obj;
}

export default function ClassesSection() {
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchClasses = async () => {
      try {
        const res = await fetch(`${BASE_URL}/api/classess?populate=*`);
        if (!res.ok) throw new Error(`Failed to fetch classes: ${res.status}`);
        const data = await res.json();
        setClasses(Array.isArray(data.data) ? data.data : []);
      } catch (err) {
        console.error("Error fetching classes:", err);
        setError(err.message || "Unknown error");
      } finally {
        setLoading(false);
      }
    };
    fetchClasses();
  }, []);

  if (loading) return <p className="text-center py-20">Loading...</p>;
  if (error) return <p className="text-center py-20 text-red-500">{error}</p>;

  return (
    <section className="py-16 bg-gradient-to-br from-gray-100 via-white to-gray-200">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-yellow-500">
        Our Classes
      </h2>
      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto px-6">
        {classes.map((c) => {
          const item = normalizeItem(c);
          const imgPath = resolveImgPath(item?.Image || item?.image);
          const imageUrl =
            imgPath && typeof imgPath === "string"
              ? imgPath.startsWith("http")
                ? imgPath
                : `${BASE_URL}${imgPath}`
              : null;

          const title = item?.Title || item?.title || item?.Name || "Untitled";
          const desc = (item?.Description || item?.description || "").replace(
            /(^"|"$)/g,
            ""
          );
          const price = item?.Price ?? item?.price ?? null;

          return (
            <div
              key={c.id}
              className="bg-white rounded-3xl shadow-xl hover:shadow-2xl overflow-hidden transition-transform duration-300 hover:scale-105 cursor-pointer"
            >
               <Link to={`/classes/${c.id}`}>
                  {imageUrl ? (
                    <img
                      src={imageUrl}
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
                <h3 className="text-xl font-bold text-gray-900">{title}</h3>
                <p className="mt-2 text-gray-600">{desc}</p>

                <div className="mt-4 flex items-center justify-center gap-3">
                  <button
                    onClick={() => {
                      addToCart({ id: c.id, title, price, image: imageUrl });
                      navigate("/cart");
                    }}
                    className="inline-block bg-black hover:bg-gray-800 text-yellow-400 font-semibold px-5 py-2 rounded-2xl shadow-md transition"
                  >
                    {price ? `Book & Pay ($${price})` : "Add to Cart"}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* ✅ See More Button */}
      <div className="mt-12 text-center">
        <Link
          to="/classes"
          className="inline-block bg-transparent border-2 border-yellow-500 text-yellow-500 font-semibold px-8 py-3 rounded-full hover:bg-yellow-500 hover:text-black transition-all duration-300"
        >
          See More
        </Link>
      </div>
    </section>
  );
}
