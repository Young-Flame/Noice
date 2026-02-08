import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { MdFavoriteBorder, MdFavorite } from "react-icons/md";
import { Loader2 } from "lucide-react";
import { useAppContext } from "../../../context/useAppContext.js";

const BASE_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:9005";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const { addToCart, addToWishlist, removeFromWishlist, isInCart, isInWishlist } = useAppContext();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`${BASE_URL}/api/products/${id}`);
        setProduct(response.data);
        setError(null);
      } catch (err) {
        console.error("Error fetching product:", err);
        setError("Failed to load product details.");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="container mx-auto p-6 max-w-[1929px] flex justify-center items-center min-h-[400px]">
        <Loader2 className="animate-spin text-gray-900" size={48} />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="container mx-auto p-6 max-w-[1929px]">
        <p className="text-red-600 text-lg font-semibold">{error || "Product not found."}</p>
      </div>
    );
  }

  const inCart = isInCart(product.id);
  const inWishlist = isInWishlist(product.id);

  const handleBuy = () => {
    if (!inCart) addToCart(product);
    navigate("/cart");
  };

  const toggleWishlist = () => {
    if (inWishlist) removeFromWishlist(product.id);
    else addToWishlist(product);
  };

  return (
    <div className="container mx-auto p-6 max-w-[1929px]">
      <div className="bg-white rounded-lg p-6 shadow-lg flex gap-8 items-start relative">
        <button onClick={toggleWishlist} aria-label={inWishlist ? "Remove from wishlist" : "Add to wishlist"} className="absolute top-6 right-6 p-2 bg-white rounded-full shadow hover:shadow-md focus:ring-2">
          {inWishlist ? <MdFavorite className="text-2xl text-red-500" /> : <MdFavoriteBorder className="text-2xl text-gray-600" />}
        </button>

        <div className="w-1/2 flex justify-center">
          <img src={product.image?.url || product.image} alt={product.title} className="max-h-96 object-contain" />
        </div>

        <div className="w-1/2">
          <h1 className="text-3xl font-bold mb-2">{product.title}</h1>
          <p className="text-2xl text-gray-700 font-semibold mb-4">Rs. {product.price}</p>
          <p className="text-gray-600 mb-6">This is a short, professional description placeholder for <span className="font-bold">{product.title}</span>. Add more details here — features, materials, sizing, and care instructions.</p>

          <div className="flex gap-3">
            <button onClick={() => addToCart(product)} disabled={inCart} className={`px-5 py-3 rounded font-bold ${inCart ? 'inline-flex items-center justify-center rounded-full font-semibold transition-transform duration-200 ease-in-out focus:outline-none bg-gray-300 text-gray-600 cursor-not-allowed opacity-70' : 'inline-flex items-center justify-center rounded-full font-semibold transition-transform duration-200 ease-in-out focus:outline-none border border-gray-600 bg-transparent text-gray-600 hover:bg-gray-600 hover:text-white text-sm font-medium px-10 py-4 shadow-sm'}`}>
              {inCart ? 'In Cart' : 'Add to cart'}
            </button>
            <button onClick={handleBuy} className="inline-flex items-center justify-center rounded-full font-semibold transition-transform duration-200 ease-in-out focus:outline-none border border-gray-600 bg-transparent text-gray-600 hover:bg-gray-600 hover:text-white text-sm font-medium shadow-sm px-5 py-3">Buy</button>
            <button onClick={toggleWishlist} className={`px-4 py-3 rounded border font-bold ${inWishlist ? 'bg-red-50 text-red-600' : 'inline-flex items-center justify-center rounded-full font-semibold transition-transform duration-200 ease-in-out focus:outline-none bg-transparent border border-gray-200 text-gray-700 hover:bg-gray-50'}`}>
              {inWishlist ? 'In Wishlist' : 'Add to wishlist'}
            </button>
          </div>

          <div className="mt-6 text-sm text-gray-500">SKU: <span className="font-mono">{String(product.id).padStart(6, '0')}</span></div>
        </div>
      </div>
    </div>
  );
}
