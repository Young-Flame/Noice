import { useState, useEffect } from "react";
import axios from "axios";
import Slider from "../../components/slider/Slider";
import ProductCard from "../products/ProductCard";
import { ArrowRight, Award, ShieldCheck, Sparkles, Loader2 } from "lucide-react";

const BASE_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:9005";

export default function Homepage() {
  const [products, setProducts] = useState([]);
  const [banners, setBanners] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        // Fetch products and banners in parallel
        const [productsRes, bannersRes] = await Promise.all([
          axios.get(`${BASE_URL}/api/products`),
          axios.get(`${BASE_URL}/api/banners`)
        ]);

        setProducts(productsRes.data);
        setBanners(bannersRes.data);
        setError(null);
      } catch (err) {
        console.error("Error fetching data:", err);
        setError("Failed to load content. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Map banners to image URLs for the slider
  const bannerImages = banners.length > 0
    ? banners.map(b => b.image?.url).filter(url => !!url)
    : [
      "/ImagesOfShoes/jordan.jpg",
      "/ImagesOfShoes/BasketBallShoes.webp",
      "/ImagesOfShoes/converser.avif",
      "/ImagesOfShoes/Sports.jpg",
    ];

  return (
    <section className="bg-[#1a1612] min-h-screen">
      {/* Hero / Slider Section */}
      <div className="@container mx-auto px-4 md:px-8 py-8">
        <div className="rounded-sm overflow-hidden shadow-2xl border border-[#3d342c] relative">
          <div className="absolute inset-0 bg-linear-to-t from-[#1a1612] via-transparent to-transparent z-10 pointer-events-none"></div>
          <Slider images={bannerImages} interval={3000} />
        </div>
      </div>

      {/* Feature Icons Bar */}
      <div className="bg-[#2a2420] border-y border-[#3d342c] py-12 mb-16">
        <div className="container mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="flex flex-col items-center gap-3 text-center group cursor-default">
            <div className="p-4 bg-[#1a1612] rounded-sm border border-[#3d342c] group-hover:border-[#8b7355] transition-all">
              <Award className="text-[#8b7355]" size={28} strokeWidth={1.5} />
            </div>
            <div>
              <span className="text-sm font-serif font-semibold text-[#e8dcc4] uppercase tracking-widest block mb-1">
                Masterful Craft
              </span>
              <span className="text-xs text-[#b8a88a] font-light">Handpicked Excellence</span>
            </div>
          </div>

          <div className="flex flex-col items-center gap-3 text-center group cursor-default">
            <div className="p-4 bg-[#1a1612] rounded-sm border border-[#3d342c] group-hover:border-[#8b7355] transition-all">
              <ShieldCheck className="text-[#8b7355]" size={28} strokeWidth={1.5} />
            </div>
            <div>
              <span className="text-sm font-serif font-semibold text-[#e8dcc4] uppercase tracking-widest block mb-1">
                Authentic Quality
              </span>
              <span className="text-xs text-[#b8a88a] font-light">Certified Genuine</span>
            </div>
          </div>

          <div className="flex flex-col items-center gap-3 text-center group cursor-default">
            <div className="p-4 bg-[#1a1612] rounded-sm border border-[#3d342c] group-hover:border-[#8b7355] transition-all">
              <Sparkles className="text-[#8b7355]" size={28} strokeWidth={1.5} />
            </div>
            <div>
              <span className="text-sm font-serif font-semibold text-[#e8dcc4] uppercase tracking-widest block mb-1">
                Curated Selection
              </span>
              <span className="text-xs text-[#b8a88a] font-light">Timeless Pieces</span>
            </div>
          </div>

          <div className="flex flex-col items-center gap-3 text-center group cursor-default">
            <div className="p-4 bg-[#1a1612] rounded-sm border border-[#3d342c] group-hover:border-[#8b7355] transition-all">
              <Award className="text-[#8b7355]" size={28} strokeWidth={1.5} />
            </div>
            <div>
              <span className="text-sm font-serif font-semibold text-[#e8dcc4] uppercase tracking-widest block mb-1">
                Bespoke Service
              </span>
              <span className="text-xs text-[#b8a88a] font-light">Personalized Care</span>
            </div>
          </div>
        </div>
      </div>

      {/* Products Section */}
      <section className="container mx-auto px-4 pb-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 pb-8 border-b border-[#3d342c]">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="w-12 h-px bg-[#8b7355]"></span>
              <span className="text-[#8b7355] font-serif text-xs uppercase tracking-[0.3em] font-semibold">
                Signature Collection
              </span>
            </div>
            <h2 className="text-5xl font-serif font-bold text-[#e8dcc4] tracking-wide">
              Featured Footwear
            </h2>
            <p className="text-[#b8a88a] mt-3 font-light max-w-xl">
              Discover our carefully curated selection of distinguished footwear, where timeless elegance meets contemporary refinement.
            </p>
          </div>

          <button className="flex items-center gap-3 text-sm font-serif font-semibold text-[#b8a88a] hover:text-[#e8dcc4] transition-colors group uppercase tracking-wider border border-[#3d342c] hover:border-[#8b7355] px-6 py-3 rounded-sm">
            Explore Collection
            <ArrowRight size={18} strokeWidth={2} className="group-hover:translate-x-1 transition-transform text-[#8b7355]" />
          </button>
        </div>

        {/* Product Grid */}
        {loading ? (
          <div className="flex flex-col justify-center items-center py-32">
            <Loader2 className="animate-spin text-[#8b7355] mb-4" size={48} strokeWidth={1.5} />
            <p className="text-[#b8a88a] font-serif font-light">Loading our collection...</p>
          </div>
        ) : error ? (
          <div className="text-center py-32 border border-[#3d342c] rounded-sm bg-[#2a2420]">
            <p className="text-red-400 text-lg font-serif font-semibold">{error}</p>
            <p className="text-[#b8a88a] mt-2 font-light text-sm">Please refresh the page or contact our support team.</p>
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-32 border border-[#3d342c] rounded-sm bg-[#2a2420]">
            <p className="text-[#b8a88a] text-lg font-serif font-light">Our curated collection is being prepared.</p>
            <p className="text-[#6b5d4f] mt-2 text-sm">Please check back soon for new arrivals.</p>
          </div>
        ) : (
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
        )}
      </section>

      {/* Heritage Banner Section */}
      <section className="bg-[#2a2420] border-y border-[#3d342c] py-20">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <div className="w-16 h-px bg-[#8b7355] mx-auto mb-6"></div>
          <h3 className="text-3xl md:text-4xl font-serif font-bold text-[#e8dcc4] mb-6 tracking-wide">
            A Legacy of Distinction
          </h3>
          <p className="text-[#b8a88a] font-light leading-relaxed text-lg max-w-2xl mx-auto mb-8">
            Since our inception, we have remained dedicated to the pursuit of excellence in footwear. 
            Each piece in our collection represents a harmonious blend of traditional craftsmanship and modern sophistication.
          </p>
          <button className="inline-flex items-center gap-3 text-sm font-serif font-semibold text-[#1a1612] bg-[#8b7355] hover:bg-[#a0866b] transition-all px-8 py-4 rounded-sm uppercase tracking-widest border border-[#8b7355] hover:border-[#a0866b] shadow-lg">
            Our Story
            <ArrowRight size={18} strokeWidth={2} />
          </button>
        </div>
      </section>
    </section>
  );
}