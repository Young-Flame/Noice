import { useAppContext } from "../../context/useAppContext.js";
import { MdFavoriteBorder, MdFavorite } from "react-icons/md";
import { useNavigate } from "react-router-dom";

export default function ProductCard({ product }) {
  const { addToCart, addToWishlist, removeFromWishlist, isInCart, isInWishlist } = useAppContext();
  const navigate = useNavigate();

  const inCart = isInCart(product.id);
  const inWishlist = isInWishlist(product.id);

  const handleBuy = () => {
    if (!inCart) addToCart(product);
    navigate("/cart");
  };

  return (
    <div className="relative border rounded-lg p-4 flex flex-col items-center bg-white shadow-sm hover:shadow-md transition-transform transform hover:-translate-y-1">
      <button onClick={() => (inWishlist ? removeFromWishlist(product.id) : addToWishlist(product))} aria-label={inWishlist ? "Remove from wishlist" : "Add to wishlist"} className="absolute top-2 right-2 p-2 bg-white rounded-full shadow hover:shadow-md focus:ring-2">
        {inWishlist ? <MdFavorite className="text-xl text-red-500" /> : <MdFavoriteBorder className="text-xl text-gray-600" />}
      </button>

      <button onClick={() => navigate(`/product/${product.id}`)} className="w-full text-left">
        <div className="w-44 h-44 flex items-center justify-center bg-gray-50 rounded-md mb-4 mx-auto">
          <img src={product.image?.url || product.image} alt={product.title} className="max-h-36 object-contain" />
        </div>
        <h3 className="font-semibold text-center text-lg">{product.title}</h3>
      </button>

      <p className="text-sm text-gray-700 mt-2 font-semibold">Rs. {product.price}</p>

      <div className="flex gap-2 mt-3 w-full">
        <button onClick={() => addToCart(product)} disabled={inCart} className={`flex-1 font-bold py-2 rounded ${inCart ? 'inline-flex items-center justify-center rounded-full font-semibold transition-transform duration-200 ease-in-out focus:outline-none bg-gray-300 text-gray-600 cursor-not-allowed opacity-70' : 'inline-flex items-center justify-center rounded-full font-semibold transition-transform duration-200 ease-in-out focus:outline-none border border-gray-600 bg-transparent text-gray-600 hover:bg-gray-600 hover:text-white text-sm font-medium shadow-sm'}`}>
          {inCart ? 'In Cart' : 'Add to cart'}
        </button>
        <button onClick={handleBuy} className="inline-flex items-center justify-center rounded-full font-semibold transition-transform duration-200 ease-in-out focus:outline-none border border-gray-600 bg-transparent text-gray-600 hover:bg-gray-600 hover:text-white text-sm font-medium shadow-sm px-4 py-2">Buy</button>
      </div>
    </div>
  );
}
