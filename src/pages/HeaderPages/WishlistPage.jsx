import React from "react";
import { useAppContext } from "../../context/useAppContext.js";

export default function WishlistPage() {
  const { wishlist, removeFromWishlist, addToCart, isInCart } = useAppContext();

  return (
    <div className="container mx-auto p-6 max-w-[1929px]">
      <h2 className="text-2xl font-bold mb-4">Your Wishlist</h2>
      {wishlist.length === 0 ? (
        <p>No items in wishlist.</p>
      ) : (
        <div className="grid gap-4">
          {wishlist.map((p) => {
            const inCart = isInCart(p.id);
            return (
              <div key={p.id} className="flex items-center gap-4 border p-4 rounded hover:shadow-sm transition-shadow">
                <div className="w-24 h-24 flex items-center justify-center bg-gray-50 rounded-md">
                  <img src={p.image?.url || p.image} alt={p.title} className="max-h-20 object-contain" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold">{p.title}</h3>
                  <p className="text-sm text-gray-600">Rs. {p.price}</p>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => addToCart(p)} disabled={inCart} className={`px-3 py-1 rounded ${inCart ? 'inline-flex items-center justify-center rounded-full font-semibold transition-transform duration-200 ease-in-out focus:outline-none bg-gray-300 text-gray-600 cursor-not-allowed opacity-70' : 'inline-flex items-center justify-center rounded-full font-semibold transition-transform duration-200 ease-in-out focus:outline-none border border-gray-600 bg-transparent text-gray-600 hover:bg-gray-600 hover:text-white text-sm font-medium shadow-sm px-3 py-1'}`}>
                    {inCart ? 'In Cart' : 'Add to Cart'}
                  </button>
                  <button onClick={() => removeFromWishlist(p.id)} className="text-sm cursor-pointer text-red-600">Remove</button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
