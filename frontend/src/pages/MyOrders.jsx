import { useEffect, useState } from "react";
import { getMyOrders } from "../api/orderApi/orderApi";
import { Link } from "react-router-dom";
import { sizedImage } from "../utils/imageUrl";

const orderSteps = [
  "PLACED",
  "CONFIRMED",
  "PROCESSING",
  "SHIPPED",
  "DELIVERED",
];

function OrderTracking({ status }) {
  if (status === "CANCELLED") {
    return (
      <div className="mt-5 rounded-lg bg-red-50 p-4 text-red-700">
        This order has been cancelled.
      </div>
    );
  }

  const currentStep = orderSteps.indexOf(status);

  return (
    <div className="mt-6 py-5 px-3 rounded-lg bg-[#F9F4F0]">
      <h3 className="mb-5 font-semibold text-[#5A3733]">Order Tracking</h3>

      <div className="flex items-start justify-between">
        {orderSteps.map((step, index) => {
          const completed = index <= currentStep;

          return (
            <div
              key={step}
              className="flex flex-1 flex-col items-center text-center"
            >
              <div
                className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${
                  completed
                    ? "bg-[#C2501A] text-white"
                    : "bg-gray-200 text-gray-500"
                }`}
              >
                {completed ? "✓" : index + 1}
              </div>

              <p className="mt-2 text-[10px] sm:text-xs text-gray-600">
                {step.charAt(0) + step.slice(1).toLowerCase()}
              </p>

              {index !== orderSteps.length - 1 && (
                <div className={`absolute`} />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

const formatDate = (date) => {
  return new Date(date).toLocaleDateString("en-PK", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};

const formatPrice = (price) => {
  return `Rs. ${Number(price).toLocaleString("en-PK")}`;
};

const statusStyles = {
  PLACED: "bg-blue-100 text-blue-700",
  CONFIRMED: "bg-indigo-100 text-indigo-700",
  PROCESSING: "bg-yellow-100 text-yellow-700",
  SHIPPED: "bg-purple-100 text-purple-700",
  DELIVERED: "bg-green-100 text-green-700",
  CANCELLED: "bg-red-100 text-red-700",
};

function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await getMyOrders();
        setOrders(response.orders || []);
      } catch (error) {
        setError(
          error.response?.data?.message ||
            "Unable to load your orders. Please try again.",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <p className="text-gray-500">Loading your orders...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <p className="text-red-500">{error}</p>
      </div>
    );
  }

  return (
    <main className="min-h-screen px-4 py-12">
      <div className="max-w-5xl mx-auto">
        <div className="mb-8">
          <Link to="/" className="text-sm transition tex-red-600 hover:text-yellow">
          ← Back to Home
        </Link>
          <h1 className="text-3xl font-semibold text-[#5A3733]">My Orders</h1>
          <p className="text-gray-500 mt-2">
            Track and manage your previous orders.
          </p>
        </div>

        {orders.length === 0 ? (
          <div className="bg-white rounded-xl p-10 text-center">
            <h2 className="text-xl font-semibold text-[#5A3733]">
              No orders yet
            </h2>
            <p className="text-gray-500 mt-2">
              Your orders will appear here once you place an order.
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <div
                key={order._id}
                className="bg-white rounded-xl p-5 md:p-7 shadow-sm"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b pb-5">
                  <div>
                    <p className="text-sm text-gray-500">Order ID</p>
                    <p className="font-medium text-[#5A3733] break-all">
                      #{order._id}
                    </p>

                    <p className="text-sm text-gray-500 mt-2">
                      {formatDate(order.createdAt)}
                    </p>
                  </div>

                  <div className="flex flex-col items-start md:items-end gap-2">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${
                        statusStyles[order.orderStatus] ||
                        "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {order.orderStatus}
                    </span>

                    <p className="text-lg font-semibold text-[#5A3733]">
                      {formatPrice(order.totalAmount)}
                    </p>
                  </div>
                </div>

                <div className="py-5 space-y-4">
                  {order.items.map((item, index) => (
                    <div
                      key={`${item.product || item.name}-${index}`}
                      className="flex items-center gap-4"
                    >
                      <img
                        src={sizedImage(item.image, 128)}
                        loading="lazy"
                        alt={item.name}
                        className="w-16 h-16 object-cover rounded-lg bg-gray-100"
                      />

                      <div className="flex-1 min-w-0">
                        <h3 className="font-medium text-[#5A3733]">
                          {item.name}
                        </h3>
                        <p className="text-sm text-gray-500">
                          Quantity: {item.quantity}
                        </p>
                      </div>

                      <p className="font-medium text-[#5A3733]">
                        {formatPrice(item.price * item.quantity)}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="border-t pt-4 flex flex-col sm:flex-row sm:justify-between gap-2 text-sm">
                  <p className="text-gray-600">
                    Payment:{" "}
                    <span className="font-medium text-[#5A3733]">
                      {order.paymentMethod === "COD"
                        ? "Cash on Delivery"
                        : order.paymentMethod}
                    </span>
                  </p>

                  <p className="text-gray-600">
                    Payment Status:{" "}
                    <span className="font-medium text-[#5A3733]">
                      {order.paymentStatus}
                    </span>
                  </p>
                </div>
                <OrderTracking status={order.orderStatus} />
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

export default MyOrders;
