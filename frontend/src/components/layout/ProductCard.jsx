import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { addCartItem } from "../../redux/features/cart/cartSlice";
import { Link } from "react-router-dom";
import { getShortName } from "../../utils/productName";

function ProductCard({ product }) {
  const dispatch = useDispatch();

  const handleAddToCart = async () => {
    try {
      await dispatch(
        addCartItem({
          productId: product._id,
          quantity: 1,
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

  return (
    <div className="flex h-full w-full flex-col items-center text-center">
      <Link to={`/product/${product._id}`} className="block">
        <div className="flex h-56 w-full items-center justify-center">
          <img
            src={product.image}
            alt={product.name}
            className="h-full max-w-full object-contain"
          />
        </div>

        <h3 className="mt-4 flex min-h-14 items-center justify-center font-heading text-[25px] font-bold text-[#939393]">
          {getShortName(product.name)}
        </h3>

        <p className="mt-2 font-heading text-[25px] font-bold text-[#EDAC1D]">
          Rs. {Number(product.price).toLocaleString("en-PK")}
        </p>
      </Link>

      <button
        type="button"
        onClick={handleAddToCart}
        className="mt-7 rounded-[10px] bg-[#EB6D2F] px-7 py-3 font-['Open_Sans'] font-bold text-white transition-colors duration-200 hover:bg-[#EDAC1D]"
      >
        Buy Now
      </button>
    </div>
  );
}

export default ProductCard;
