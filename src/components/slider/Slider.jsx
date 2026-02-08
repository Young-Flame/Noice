import { useEffect, useState } from "react";
import { MdNavigateNext, MdNavigateBefore } from "react-icons/md";

export default function Slider({ images = [], interval }) {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        if (!images || images.length <= 1) return;
        const id = setInterval(() => setIndex((i) => (i + 1) % images.length), interval);
        return () => clearInterval(id);
    }, [images, interval]);

    if (!images || images.length === 0) return null;

    const goToPrevious = () => setIndex((i) => (i - 1 + images.length) % images.length);
    const goToNext = () => setIndex((i) => (i + 1) % images.length);

    return (
        <div className="w-full px-4 md:px-6 lg:px-8">
            <div className="group relative overflow-hidden rounded-xl w-full shadow-2xl">
                {/* Image Container - Aspect Ratio Based Height */}
                <div className="relative w-full aspect-[16/7] md:aspect-[21/9] lg:aspect-[21/8] bg-gradient-to-br from-gray-100 to-gray-50">
                    {images.map((src, i) => (
                        <img
                            key={i}
                            src={src}
                            alt={`slide-${i}`}
                            className={`absolute inset-0 w-full h-full object-cover transition-all duration-1000 ease-in-out ${
                                i === index ? "opacity-100 scale-100" : "opacity-0 scale-105"
                            }`}
                        />
                    ))}
                    
                    {/* Subtle gradient overlay for better text/button visibility */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none"></div>
                </div>

                {/* Navigation Buttons */}
                <button
                    onClick={goToPrevious}
                    className="absolute left-4 md:left-6 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-gray-800 p-3 md:p-4 rounded-full transition-all duration-300 opacity-0 group-hover:opacity-100 hover:scale-110 shadow-lg z-20"
                    aria-label="Previous slide"
                >
                    <MdNavigateBefore className="text-2xl md:text-3xl" />
                </button>
                <button
                    onClick={goToNext}
                    className="absolute right-4 md:right-6 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-gray-800 p-3 md:p-4 rounded-full transition-all duration-300 opacity-0 group-hover:opacity-100 hover:scale-110 shadow-lg z-20"
                    aria-label="Next slide"
                >
                    <MdNavigateNext className="text-2xl md:text-3xl" />
                </button>

                {/* Slide Indicators - Modern pill style */}
                <div className="absolute bottom-4 md:bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-20 bg-black/30 backdrop-blur-sm px-4 py-2 rounded-full">
                    {images.map((_, i) => (
                        <button
                            key={i}
                            onClick={() => setIndex(i)}
                            className={`transition-all duration-300 rounded-full ${
                                i === index
                                    ? "bg-white w-8 h-2"
                                    : "bg-white/50 w-2 h-2 hover:bg-white/75"
                            }`}
                            aria-label={`Go to slide ${i + 1}`}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}