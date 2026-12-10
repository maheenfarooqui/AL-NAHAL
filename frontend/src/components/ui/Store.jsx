import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { getProducts } from "../../api/productApi/productApi";
import ProductCard from "../layout/ProductCard";
import HoneyAnim from "../layout/HoneyAnim";

function Store() {
  const trackRef = useRef(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let animationFrame = null;
    let paused = false;

    const move = () => {
      if (!paused) {
        track.scrollLeft += 0.5;

        if (track.scrollLeft >= track.scrollWidth - track.clientWidth) {
          track.scrollLeft = 0;
        }
      }

      animationFrame = requestAnimationFrame(move);
    };

    // Only run the auto-scroll while the slider is on screen (saves battery/CPU).
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && animationFrame === null) {
        animationFrame = requestAnimationFrame(move);
      } else if (!entry.isIntersecting && animationFrame !== null) {
        cancelAnimationFrame(animationFrame);
        animationFrame = null;
      }
    });
    observer.observe(track);

    const pause = () => {
      paused = true;
    };

    const resume = () => {
      paused = false;
    };

    track.addEventListener("mouseenter", pause);
    track.addEventListener("mouseleave", resume);
    track.addEventListener("touchstart", pause);
    track.addEventListener("touchend", resume);

    return () => {
      observer.disconnect();
      if (animationFrame !== null) cancelAnimationFrame(animationFrame);
      track.removeEventListener("mouseenter", pause);
      track.removeEventListener("mouseleave", resume);
      track.removeEventListener("touchstart", pause);
      track.removeEventListener("touchend", resume);
    };
  }, []);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getProducts();

       
        setProducts(Array.isArray(data) ? data : data.products || []);
      } catch (err) {
        setError(err.response?.data?.message || "Products not found");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <section id="stor">
      <div className="mx-auto max-w-7xl px-5">
        <div className="flex flex-col items-center gap-5 px-5 py-16 md:px-10 md:py-20 lg:px-[70px] lg:py-[100px]">
          <span className="font-body text-sm font-bold tracking-wider text-[#B84A14]">
            STORE
          </span>

          <h1 className="relative inline-block pb-2 font-heading text-4xl font-bold text-[#5A3733] after:absolute after:bottom-0 after:left-0 after:h-[5px] after:w-[50px] after:rounded-sm after:bg-[#EB6D2F] sm:text-5xl md:text-6xl">
            OUR HONEY
            <HoneyAnim className="left-[70px]" />
          </h1>

          <p className="max-w-[700px] text-center font-body text-sm leading-7 text-[#41393F] md:text-base lg:text-lg">
            Shop our best honey bottled this season. We produce only natural,
            raw, and sweet honey without any impurities or additives. If you
            want to buy honey, hurry up!
          </p>
        </div>

        <div
          ref={trackRef}
          className="flex overflow-x-auto scroll-smooth [&::-webkit-scrollbar]:hidden"
          style={{ scrollbarWidth: "none" }}
        >
          {loading ? (
            <p className="w-full py-10 text-center">
              Loading honey products...
            </p>
          ) : error ? (
            <p className="w-full py-10 text-center text-red-700">{error}</p>
          ) : products.length === 0 ? (
            <p className="w-full py-10 text-center">No products available.</p>
          ) : (
            products.map((product) => (
              <div
                key={product._id}
                className="w-full shrink-0 sm:w-1/2 lg:w-1/4"
              >
                <ProductCard product={product} />
              </div>
            ))
          )}
        </div>

        <div className="flex justify-center pb-16 pt-10 md:pb-20">
          <Link
            to="/products"
            className="group inline-flex items-center gap-2 rounded-[10px] border-2 border-[#EB6D2F] px-7 py-3 font-heading font-bold text-[#5A3733] transition hover:bg-[#C2501A] hover:text-white"
          >
            See All Products
            <ArrowRight
              size={18}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Store;
