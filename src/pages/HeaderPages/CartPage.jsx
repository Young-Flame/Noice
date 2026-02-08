import { useAppContext } from "../../context/useAppContext.js";
import { Trash2, ShoppingBag, ArrowRight, Minus, Plus } from "lucide-react";
import { Link } from "react-router-dom";

export default function CartPage() {
  const { cart, removeFromCart, updateCartQuantity } = useAppContext();

  const total = cart.reduce((s, p) => s + p.price * (p.qty || 1), 0).toFixed(2);

  const handleQuantityChange = (productId, newQty) => {
    if (newQty < 1) return;
    if (updateCartQuantity) {
      updateCartQuantity(productId, newQty);
    }
  };

  return (
    <div className="min-h-screen bg-[#f5f1eb] py-12">
      <div className="container mx-auto max-w-6xl px-4 md:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-10 pb-6 border-b border-[#d4c5b0]">
          <div className="flex items-center gap-3 mb-3">
            <span className="w-12 h-px bg-[#8b6f47]"></span>
            <span className="text-[#8b6f47] font-serif text-xs uppercase tracking-[0.3em] font-semibold">
              Shopping Cart
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-[#2c1810] tracking-wide">
            Your Selection
          </h1>
        </div>

        {cart.length === 0 ? (
          /* Empty Cart State */
          <div className="text-center py-20 bg-white rounded-sm border border-[#d4c5b0] shadow-lg">
            <div className="max-w-md mx-auto">
              <div className="p-6 bg-[#faf8f5] rounded-full w-24 h-24 mx-auto mb-6 border border-[#d4c5b0] flex items-center justify-center">
                <ShoppingBag className="text-[#8b6f47]" size={40} strokeWidth={1.5} />
              </div>
              <h3 className="text-2xl font-serif font-semibold text-[#2c1810] mb-3">
                Your Cart is Empty
              </h3>
              <p className="text-[#6b5d4f] font-light mb-8">
                Discover our curated collection and find pieces that speak to your style.
              </p>
              <Link
                to="/products"
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#8b6f47] text-white rounded-sm font-serif font-semibold hover:bg-[#a0866b] transition-all shadow-lg uppercase tracking-widest text-sm"
              >
                Explore Collection
                <ArrowRight size={18} strokeWidth={2} />
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {cart.map((p) => (
                <div
                  key={p.id}
                  className="flex flex-col sm:flex-row items-start sm:items-center gap-4 bg-white border border-[#d4c5b0] p-6 rounded-sm hover:shadow-lg transition-all"
                >
                  {/* Product Image */}
                  <div className="w-full sm:w-32 h-32 flex items-center justify-center bg-[#faf8f5] rounded-sm border border-[#d4c5b0] overflow-hidden">
                    <img
                      src={p.image?.url || p.image}
                      alt={p.title}
                      className="max-h-28 max-w-full object-contain"
                    />
                  </div>

                  {/* Product Details */}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-serif font-semibold text-lg text-[#2c1810] mb-1">
                      {p.title}
                    </h3>
                    <p className="text-sm text-[#6b5d4f] font-light mb-3">
                      Rs. {p.price.toFixed(2)} per item
                    </p>

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-serif font-semibold text-[#6b5d4f] uppercase tracking-wider">
                        Quantity:
                      </span>
                      <div className="flex items-center border border-[#d4c5b0] rounded-sm">
                        <button
                          onClick={() => handleQuantityChange(p.id, (p.qty || 1) - 1)}
                          className="p-2 hover:bg-[#faf8f5] transition-colors"
                          disabled={!updateCartQuantity}
                        >
                          <Minus size={14} className="text-[#6b5d4f]" />
                        </button>
                        <span className="px-4 py-1 text-sm font-semibold text-[#2c1810] min-w-[40px] text-center">
                          {p.qty || 1}
                        </span>
                        <button
                          onClick={() => handleQuantityChange(p.id, (p.qty || 1) + 1)}
                          className="p-2 hover:bg-[#faf8f5] transition-colors"
                          disabled={!updateCartQuantity}
                        >
                          <Plus size={14} className="text-[#6b5d4f]" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Price & Remove */}
                  <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-start w-full sm:w-auto gap-4">
                    <div className="text-right">
                      <div className="text-xs text-[#6b5d4f] font-light mb-1">Subtotal</div>
                      <div className="text-2xl font-serif font-bold text-[#2c1810]">
                        Rs. {(p.price * (p.qty || 1)).toFixed(2)}
                      </div>
                    </div>
                    <button
                      onClick={() => removeFromCart(p.id)}
                      className="flex items-center gap-2 px-4 py-2 text-sm font-serif font-semibold text-red-600 hover:text-red-700 hover:bg-red-50 rounded-sm transition-all border border-transparent hover:border-red-200"
                    >
                      <Trash2 size={16} />
                      <span className="hidden sm:inline">Remove</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white border border-[#d4c5b0] rounded-sm p-6 shadow-lg sticky top-24">
                <h3 className="text-xl font-serif font-bold text-[#2c1810] mb-6 pb-4 border-b border-[#d4c5b0]">
                  Order Summary
                </h3>

                <div className="space-y-4 mb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-[#6b5d4f] font-light">Items ({cart.length})</span>
                    <span className="text-[#2c1810] font-semibold">Rs. {total}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-[#6b5d4f] font-light">Shipping</span>
                    <span className="text-[#8b6f47] font-semibold">Calculated at checkout</span>
                  </div>
                </div>

                <div className="border-t border-[#d4c5b0] pt-4 mb-6">
                  <div className="flex justify-between items-baseline">
                    <span className="text-sm font-serif font-semibold text-[#6b5d4f] uppercase tracking-wider">
                      Total
                    </span>
                    <span className="text-3xl font-serif font-bold text-[#2c1810]">
                      Rs. {total}
                    </span>
                  </div>
                </div>

                <button className="w-full flex items-center justify-center gap-2 py-4 bg-[#2c1810] text-white rounded-sm font-serif font-semibold hover:bg-[#1a0f08] transition-all shadow-lg uppercase tracking-widest text-sm mb-3">
                  Proceed to Checkout
                  <ArrowRight size={18} strokeWidth={2} />
                </button>

                <Link
                  to="/products"
                  className="block text-center py-3 text-sm font-serif font-semibold text-[#8b6f47] hover:text-[#2c1810] transition-colors"
                >
                  Continue Shopping
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}