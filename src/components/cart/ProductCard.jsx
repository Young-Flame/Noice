import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import ProductCard from "../products/ProductCard";
import { Loader2, Search, Archive } from "lucide-react";

const BASE_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:9005";

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isInitialLoad, setIsInitialLoad] = useState(true);
  const [error, setError] = useState(null);
  const { search } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const searchParams = new URLSearchParams(search);
        const query = searchParams.get("search");

        const url = query
          ? `${BASE_URL}/api/products?search=${encodeURIComponent(query)}`
          : `${BASE_URL}/api/products`;

        const response = await axios.get(url);
        setProducts(response.data);
        setError(null);
      } catch (err) {
        console.error("Error fetching products:", err);
        setError("Failed to load products. Please try again later.");
      } finally {
        setLoading(false);
        setIsInitialLoad(false);
      }
    };

    fetchProducts();
  }, [search]);

  const searchParams = new URLSearchParams(search);
  const query = searchParams.get("search");

  return (
    <main className="min-h-screen bg-[#1a1612]">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12">
        {/* Header Section */}
        <div className="border-b border-[#3d342c] pb-8 mb-12">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-12 h-px bg-[#8b7355]"></span>
            <span className="text-[#8b7355] font-serif text-xs uppercase tracking-[0.3em] font-semibold">
              {query ? "Search Results" : "Our Collection"}
            </span>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-[#e8dcc4] mb-3 tracking-wide">
            {query ? (
              <>
                Results for <span className="text-[#8b7355]">"{query}"</span>
              </>
            ) : (
              "Complete Collection"
            )}
          </h1>
          
          <div className="flex items-center gap-3">
            <p className="text-[#b8a88a] font-light">
              {query
                ? `${products.length} ${products.length === 1 ? 'item' : 'items'} discovered`
                : "Explore our carefully curated selection of distinguished footwear"}
            </p>
            {loading && products.length > 0 && (
              <Loader2 className="animate-spin text-[#8b7355]" size={16} strokeWidth={1.5} />
            )}
          </div>
        </div>

        {/* Content Section */}
        {loading && isInitialLoad ? (
          <div className="flex flex-col justify-center items-center py-32">
            <Loader2 className="animate-spin text-[#8b7355] mb-4" size={48} strokeWidth={1.5} />
            <p className="text-[#b8a88a] font-serif font-light">
              {query ? "Searching our collection..." : "Loading our collection..."}
            </p>
          </div>
        ) : error ? (
          <div className="text-center py-32 border border-[#3d342c] rounded-sm bg-[#2a2420]">
            <div className="max-w-md mx-auto">
              <p className="text-red-400 text-lg font-serif font-semibold mb-2">{error}</p>
              <p className="text-[#b8a88a] font-light text-sm">
                Please refresh the page or contact our support team for assistance.
              </p>
            </div>
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-32 border border-[#3d342c] rounded-sm bg-[#2a2420]">
            <div className="max-w-md mx-auto">
              {query ? (
                <>
                  <div className="p-6 bg-[#1a1612] rounded-full w-24 h-24 mx-auto mb-6 border border-[#3d342c] flex items-center justify-center">
                    <Search className="text-[#8b7355]" size={36} strokeWidth={1.5} />
                  </div>
                  <p className="text-[#e8dcc4] text-xl font-serif font-semibold mb-3">
                    No Results Found
                  </p>
                  <p className="text-[#b8a88a] font-light mb-8">
                    We couldn't find any items matching <span className="text-[#8b7355] font-medium">"{query}"</span>
                  </p>
                  <button
                    onClick={() => navigate('/products')}
                    className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#8b7355] text-[#1a1612] rounded-sm font-serif font-semibold hover:bg-[#a0866b] transition-all shadow-lg uppercase tracking-widest text-sm border border-[#8b7355] hover:border-[#a0866b]"
                  >
                    View Complete Collection
                  </button>
                </>
              ) : (
                <>
                  <div className="p-6 bg-[#1a1612] rounded-full w-24 h-24 mx-auto mb-6 border border-[#3d342c] flex items-center justify-center">
                    <Archive className="text-[#8b7355]" size={36} strokeWidth={1.5} />
                  </div>
                  <p className="text-[#e8dcc4] text-xl font-serif font-semibold mb-3">
                    Collection Unavailable
                  </p>
                  <p className="text-[#b8a88a] font-light">
                    Our curated collection is currently being prepared. Please check back soon.
                  </p>
                </>
              )}
            </div>
          </div>
        ) : (
          <>
            {/* Product Count Bar */}
            <div className="flex items-center justify-between mb-8 pb-4 border-b border-[#3d342c]/50">
              <p className="text-[#b8a88a] font-serif text-sm">
                <span className="text-[#e8dcc4] font-semibold">{products.length}</span> {products.length === 1 ? 'Item' : 'Items'}
              </p>
              {query && (
                <button
                  onClick={() => navigate('/products')}
                  className="text-[#8b7355] hover:text-[#a0866b] font-serif text-sm font-semibold transition-colors uppercase tracking-wider"
                >
                  Clear Search
                </button>
              )}
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {products.map((p) => (
                <div 
                  key={p.id} 
                  className="group transition-all duration-500 hover:-translate-y-2"
                >
                  <ProductCard product={p} />
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </main>
  );
}