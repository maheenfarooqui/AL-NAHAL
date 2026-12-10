
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getProductById, getProducts } from "../api/productApi/productApi";
import ProductCard from "../components/layout/ProductCard";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { addCartItem } from "../redux/features/cart/cartSlice";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import { sizedImage } from "../utils/imageUrl";

// Header is fixed, so the content gets top padding to start below it.
function PageShell({ children }) {
  return (
    <div className="bg-[#F8F2EE]">
      <Header />
      <div className="pt-24 md:pt-28">{children}</div>
      <Footer />
    </div>
  );
}

export default function ProductDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();

  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [allProducts, setAllProducts] = useState([]);

  // Load all products once for the "More Honey" grid below the product.
  useEffect(() => {
    getProducts()
      .then((data) => setAllProducts(Array.isArray(data) ? data : data.products || []))
      .catch(() => setAllProducts([]));
  }, []);

  // Opening another product from the grid: start at the top of the page.
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [id]);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchProduct() {
      try {
        setLoading(true);
        setError("");
        setProduct(null);
        setQuantity(1);

        const data = await getProductById(id);


        setProduct(data.product || data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Something went wrong.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchProduct();

    return () => controller.abort();
  }, [id]);

const handleAddToCart = async () => {
  try {
    await dispatch(
      addCartItem({
        productId: product._id,
        quantity: quantity,
        product,
      }),
    ).unwrap();

    toast.success(`${product.name} added to cart!`);
  } catch (error) {
    toast.error(
      typeof error === "string" ? error : "Could not add product to cart.",
    );
  }
};

  if (loading) {
    return (
      <PageShell>
        <div className="grid min-h-[60vh] place-items-center bg-[#F8F2EE]">
          <p className="text-sm text-[#674039]">Loading your honey...</p>
        </div>
      </PageShell>
    );
  }

  if (error || !product) {
    return (
      <PageShell>
      <div className="grid min-h-[60vh] place-items-center bg-[#F8F2EE] px-5">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-[#603A35]">
            Product not found
          </h2>
          <p className="mt-3 text-sm text-[#7A6A60]">
            {error || "This product may no longer be available."}
          </p>
          <Link
            to="/products"
            className="mt-6 inline-block rounded-md bg-[#F36B32] px-6 py-3 text-sm font-semibold text-white"
          >
            Back to Store
          </Link>
        </div>
      </div>
      </PageShell>
    );
  }

  const stock = Number(product.stock) || 0;
  const imageUrl = sizedImage(product.image, 960);

  return (
    <PageShell>
    <main className="min-h-screen bg-[#F8F2EE] px-5 py-8 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <Link
          to="/products"
          className="inline-flex items-center gap-2 text-sm text-[#7A6A60] transition hover:text-[#F36B32]"
        >
          <span>←</span> Back to Store
        </Link>

        <section className="mt-7 grid gap-8 rounded-xl bg-[#FFFDFA] p-5 shadow-sm sm:p-8 lg:grid-cols-2 lg:gap-12 lg:p-10">
          {/* Product Image */}
          <div className="flex min-h-[320px] items-center justify-center overflow-hidden rounded-lg bg-[#F8F2EE] p-5 sm:min-h-[480px] sm:p-8">
            {imageUrl ? (
              <img
                src={imageUrl}
                alt={product.name}
                className="h-full max-h-[480px] w-full object-contain"
              />
            ) : (
              <p className="text-sm text-[#7A6A60]">No image available</p>
            )}
          </div>

          {/* Product Information */}
          <div className="flex flex-col justify-center py-2 sm:py-5">
            <p
              className={`mb-3 text-sm font-medium ${
                stock > 0 ? "text-green-700" : "text-red-700"
              }`}
            >
              {stock > 0 ? "● In stock" : "● Out of stock"}
            </p>

            <h1 className="font-serif text-3xl font-bold leading-tight text-[#603A35] sm:text-4xl">
              {product.name}
            </h1>

            {product.slug && (
              <p className="mt-3 text-sm text-[#7A6A60]">
                Product: {product.slug}
              </p>
            )}

            <p className="mt-6 text-2xl font-bold text-[#F36B32]">
              Rs. {Number(product.price).toLocaleString("en-PK")}
            </p>
            <p className="mt-1 text-sm text-[#8A6A64]">
              Delivery charges applicable according to area.
            </p>

            <div className="my-7 border-t border-[#EDE2DC]" />

            <div className="flex flex-wrap items-center gap-4">
              <label htmlFor="quantity" className="text-sm font-medium">
                Quantity
              </label>

              <input
                id="quantity"
                type="number"
                min="1"
                max={stock}
                value={quantity}
                disabled={stock === 0}
                onChange={(e) => {
                  const value = Number(e.target.value);
                  if (Number.isInteger(value) && value >= 1 && value <= stock) {
                    setQuantity(value);
                  }
                }}
                className="w-20 rounded-md border border-[#E6D9D1] bg-white px-3 py-3 text-center outline-none focus:border-[#F36B32] disabled:opacity-50"
              />

              <button
                type="button"
                onClick={handleAddToCart}
                disabled={stock === 0}
                className="cursor-pointer rounded-md bg-[#F36B32] px-7 py-3 text-sm font-bold text-white transition hover:bg-[#DC5725] disabled:cursor-not-allowed disabled:bg-gray-400"
              >
                {stock > 0 ? "Add to Cart" : "Out of Stock"}
              </button>
            </div>

            <div className="mt-8 border-t border-[#EDE2DC]">
              <p className="border-b border-[#EDE2DC] py-4 text-xs font-semibold uppercase tracking-wider text-[#F36B32]">
                Product Description
              </p>

              <p className="mt-5 whitespace-pre-line text-sm leading-7 text-[#7A6A60] sm:text-base">
                {product.description}
              </p>

              {product.weight && (
                <p className="mt-5 text-sm text-[#7A6A60]">
                  <span className="font-semibold text-[#603A35]">
                    Weight:
                  </span>{" "}
                  {product.weight}
                </p>
              )}

              <p className="mt-3 text-sm text-[#7A6A60]">
                <span className="font-semibold text-[#603A35]">
                  Availability:
                </span>{" "}
                {stock > 0 ? `${stock} available` : "Currently unavailable"}
              </p>
            </div>
          </div>
        </section>

        {/* Other products */}
        {allProducts.some((item) => item._id !== product._id) && (
          <section className="mt-14 pb-6">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <h2 className="font-heading text-3xl font-bold text-[#603A35] sm:text-4xl">
                More Honey
              </h2>
              <Link
                to="/products"
                className="text-sm font-semibold text-[#B84A14] transition hover:text-[#EDAC1D]"
              >
                See all products →
              </Link>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {allProducts
                .filter((item) => item._id !== product._id)
                .map((item) => (
                  <div
                    key={item._id}
                    className="p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                  >
                    <ProductCard product={item} />
                  </div>
                ))}
            </div>
          </section>
        )}
      </div>
    </main>
    </PageShell>
  );
}

