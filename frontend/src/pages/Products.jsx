import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Search, Truck } from "lucide-react";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import ProductCard from "../components/layout/ProductCard";
import HoneyAnim from "../components/layout/HoneyAnim";
import { getProducts } from "../api/productApi/productApi";

const SORT_OPTIONS = {
  featured: { label: "Featured", compare: () => 0 },
  "price-asc": { label: "Price: Low to High", compare: (a, b) => a.price - b.price },
  "price-desc": { label: "Price: High to Low", compare: (a, b) => b.price - a.price },
  name: { label: "Name: A to Z", compare: (a, b) => a.name.localeCompare(b.name) },
};

function ProductSkeleton() {
  return (
    <div className="animate-pulse p-6 shadow-sm">
      <div className="mx-auto h-56 w-3/4 rounded-xl bg-[#EFE3DA]" />
      <div className="mx-auto mt-6 h-6 w-2/3 rounded bg-[#EFE3DA]" />
      <div className="mx-auto mt-3 h-6 w-1/3 rounded bg-[#EFE3DA]" />
      <div className="mx-auto mt-7 h-11 w-32 rounded-[10px] bg-[#EFE3DA]" />
    </div>
  );
}

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("featured");

  useEffect(() => {
    window.scrollTo(0, 0);

    const fetchProducts = async () => {
      try {
        const data = await getProducts();
        setProducts(Array.isArray(data) ? data : data.products || []);
      } catch (err) {
        setError(err.response?.data?.message || "Could not load products.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const visibleProducts = useMemo(() => {
    const term = search.trim().toLowerCase();

    return products
      .filter(
        (product) =>
          !term ||
          product.name.toLowerCase().includes(term) ||
          product.description?.toLowerCase().includes(term),
      )
      .sort(SORT_OPTIONS[sort].compare);
  }, [products, search, sort]);

  return (
    <div className="bg-[#F9F4F0]">
      <Header />

      <main className="min-h-screen pt-20 md:pt-32">
        {/* Page heading */}
        <section className="mx-auto max-w-7xl px-5 md:px-10">
         

          <div className="flex flex-col items-center gap-5 py-10 text-center md:py-10">
            <span className="font-body text-sm font-bold tracking-wider text-[#EB6D2F]">
              STORE
            </span>

            <h1 className="relative inline-block pb-2 font-heading text-4xl font-bold text-[#5A3733] after:absolute after:bottom-0 after:left-0 after:h-[5px] after:w-[50px] after:rounded-sm after:bg-[#EB6D2F] sm:text-5xl md:text-6xl">
              ALL HONEY
              <HoneyAnim className="left-[70px]" />
            </h1>

            <p className="max-w-[700px] font-body text-sm leading-7 text-[#41393F] md:text-base lg:text-lg">
              100% pure, raw and natural honey collected from the best regions
              of Pakistan. Pick your favourite and we will deliver it to your
              door.
            </p>
          </div>
        </section>

        {/* Search + sort */}
        <section className="mx-auto max-w-7xl px-5 md:px-10">
          <div className="flex flex-col gap-4 rounded-2xl bg-[#FFFDFA] p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
            <label className="relative flex-1 sm:max-w-sm">
              <span className="sr-only">Search honey</span>
              <Search
                size={18}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#8B7770]"
              />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search honey..."
                className="w-full rounded-lg border border-[#E8DCD4] bg-white py-2.5 pl-10 pr-3 text-[#5A3733] outline-none transition focus:border-[#EB6D2F]"
              />
            </label>

            <div className="flex items-center justify-between gap-4 sm:justify-end">
              <p className="text-sm text-[#8B7770]">
                {loading ? "Loading..." : `${visibleProducts.length} products`}
              </p>

              <label className="flex items-center gap-2 text-sm text-[#5A3733]">
                <span className="hidden sm:inline">Sort by</span>
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  className="cursor-pointer rounded-lg border border-[#E8DCD4] bg-white px-3 py-2.5 outline-none transition focus:border-[#EB6D2F]"
                >
                  {Object.entries(SORT_OPTIONS).map(([value, option]) => (
                    <option key={value} value={value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </div>
        </section>

        {/* Products grid */}
        <section className="mx-auto max-w-7xl px-5 py-10 md:px-10 md:py-14">
          {loading ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {Array.from({ length: 4 }, (_, i) => (
                <ProductSkeleton key={i} />
              ))}
            </div>
          ) : error ? (
            <p className="py-16 text-center text-red-600">{error}</p>
          ) : visibleProducts.length === 0 ? (
            <div className="py-16 text-center">
              <p className="font-heading text-2xl text-[#5A3733]">
                No honey found
              </p>
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  className="mt-4 font-semibold text-[#EB6D2F] underline"
                >
                  Clear search
                </button>
              )}
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {visibleProducts.map((product) => (
                <div
                  key={product._id}
                  className="p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          )}

          <p className="mt-10 flex items-center justify-center gap-2 text-center text-sm text-[#8B7770]">
            <Truck size={18} className="shrink-0 text-[#EB6D2F]" />
            Cash on Delivery available. Delivery charges applicable according
            to area.
          </p>
        </section>
      </main>

      <Footer />
    </div>
  );
}
