import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { getAllOrders, updateOrderStatus } from "../../api/orderApi/orderApi";

const statuses = [
  "PLACED",
  "CONFIRMED",
  "PROCESSING",
  "SHIPPED",
  "DELIVERED",
  "CANCELLED",
];

const statusStyles = {
  PLACED: "bg-blue-100 text-blue-700",
  CONFIRMED: "bg-indigo-100 text-indigo-700",
  PROCESSING: "bg-yellow-100 text-yellow-700",
  SHIPPED: "bg-purple-100 text-purple-700",
  DELIVERED: "bg-green-100 text-green-700",
  CANCELLED: "bg-red-100 text-red-700",
};

const formatPrice = (price) => `Rs. ${Number(price).toLocaleString("en-PK")}`;

const formatDate = (date) =>
  new Date(date).toLocaleDateString("en-PK", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState(null);

  const fetchOrders = async () => {
    try {
      setError("");
      const response = await getAllOrders();
      setOrders(response.orders || []);
    } catch (error) {
      setError(error.response?.data?.message || "Unable to fetch orders.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleStatusChange = async (orderId, status) => {
    try {
      setUpdatingId(orderId);

      const response = await updateOrderStatus(orderId, status);

      setOrders((previousOrders) =>
        previousOrders.map((order) =>
          order._id === orderId
            ? { ...order, orderStatus: response.order.orderStatus }
            : order,
        ),
      );

      toast.success("Order status updated successfully!");
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Unable to update order status.",
      );
    } finally {
      setUpdatingId(null);
    }
  };

  const totalOrders = orders.length;
  const pendingOrders = orders.filter(
    (order) =>
      order.orderStatus === "PLACED" || order.orderStatus === "CONFIRMED",
  ).length;
  const shippedOrders = orders.filter(
    (order) => order.orderStatus === "SHIPPED",
  ).length;
  const deliveredOrders = orders.filter(
    (order) => order.orderStatus === "DELIVERED",
  ).length;

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500">Loading orders...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <p className="text-red-500">{error}</p>
        <button
          onClick={fetchOrders}
          className="rounded-lg bg-[#EB6D2F] px-5 py-2 text-white"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <section className="min-h-screen bg-[#F9F4F0] px-4 py-8 md:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-semibold text-[#5B3736] font-heading">
              Orders Dashboard
            </h1>
            <p className="mt-2 text-gray-500">
              Manage and track your customer orders.
            </p>
          </div>

          <button
            onClick={fetchOrders}
            className="rounded-lg bg-[#EB6D2F] px-5 py-2.5 font-medium text-white transition hover:bg-[#d95d25]"
          >
            Refresh Orders
          </button>
        </div>

        {/* Summary Cards */}
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 font-heading">
          <SummaryCard title="Total Orders" value={totalOrders} />
          <SummaryCard title="Pending Orders" value={pendingOrders} />
          <SummaryCard title="Shipped Orders" value={shippedOrders} />
          <SummaryCard title="Delivered Orders" value={deliveredOrders} />
        </div>

        {/* Orders */}
        {orders.length === 0 ? (
          <div className="rounded-xl bg-white p-10 text-center shadow-sm">
            <h2 className="text-xl font-semibold text-[#5B3736]">
              No orders yet
            </h2>
            <p className="mt-2 text-gray-500">
              Customer orders will appear here.
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <div
                key={order._id}
                className="overflow-hidden rounded-xl bg-white p-5 shadow-sm md:p-7"
              >
                {/* Order Header */}
                <div className="flex flex-col gap-4 border-b pb-5 md:flex-row md:items-center md:justify-between">
                  <div>
                    <p className="text-xs text-gray-500">Order ID</p>
                    <p className="break-all font-semibold text-[#5B3736]">
                      #{order._id}
                    </p>
                    <p className="mt-2 text-sm text-gray-500">
                      {formatDate(order.createdAt)}
                    </p>
                  </div>

                  <div className="flex flex-col items-start gap-2 md:items-end">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        statusStyles[order.orderStatus] ||
                        "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {order.orderStatus}
                    </span>

                    <p className="text-xl font-bold text-[#5B3736]">
                      {formatPrice(order.totalAmount)}
                    </p>
                  </div>
                </div>

                {/* Customer Details */}
                <div className="grid grid-cols-1 gap-5 border-b py-5 md:grid-cols-2">
                  <div>
                    <h3 className="mb-3 font-semibold text-[#5B3736]">
                      Customer Details
                    </h3>
                    <p className="text-sm text-gray-700">
                      {order.shippingAddress?.fullName}
                    </p>
                    <p className="mt-1 text-sm text-gray-500">
                      {order.user?.email || order.email || "Email unavailable"}
                      {!order.user && " (Guest)"}
                    </p>
                    <p className="mt-1 text-sm text-gray-500">
                      {order.shippingAddress?.phone}
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-3 font-semibold text-[#5B3736]">
                      Delivery Address
                    </h3>
                    <p className="text-sm text-gray-700">
                      {order.shippingAddress?.address}
                    </p>
                    <p className="mt-1 text-sm text-gray-500">
                      {order.shippingAddress?.city}
                    </p>
                  </div>
                </div>

                {/* Products */}
                <div className="border-b py-5">
                  <h3 className="mb-4 font-semibold text-[#5B3736]">
                    Ordered Products
                  </h3>

                  <div className="space-y-4">
                    {order.items.map((item, index) => (
                      <div
                        key={`${item.product || item.name}-${index}`}
                        className="flex items-center gap-4"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-16 w-16 rounded-lg bg-gray-100 object-cover"
                        />

                        <div className="min-w-0 flex-1">
                          <p className="font-medium text-[#5B3736]">
                            {item.name}
                          </p>
                          <p className="mt-1 text-sm text-gray-500">
                            Quantity: {item.quantity}
                          </p>
                        </div>

                        <p className="text-sm font-semibold text-[#5B3736]">
                          {formatPrice(item.price * item.quantity)}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Payment and Status */}
                <div className="flex flex-col gap-5 pt-5 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-sm text-gray-500">
                      Payment Method:{" "}
                      <span className="font-medium text-[#5B3736]">
                        {order.paymentMethod === "COD"
                          ? "Cash on Delivery"
                          : order.paymentMethod}
                      </span>
                    </p>

                    <p className="mt-2 text-sm text-gray-500">
                      Payment Status:{" "}
                      <span className="font-medium text-[#5B3736]">
                        {order.paymentStatus}
                      </span>
                    </p>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-[#5B3736]">
                      Update Order Status
                    </label>

                    <select
                      value={order.orderStatus}
                      disabled={updatingId === order._id}
                      onChange={(e) =>
                        handleStatusChange(order._id, e.target.value)
                      }
                      className="rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-[#EB6D2F] disabled:opacity-50"
                    >
                      {statuses.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>

                    {updatingId === order._id && (
                      <p className="text-xs text-gray-500">
                        Updating status...
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

const SummaryCard = ({ title, value }) => (
  <div className="rounded-xl bg-white p-5 shadow-sm">
    <p className="text-sm text-gray-500">{title}</p>
    <h2 className="mt-2 text-3xl font-bold text-[#5B3736]">{value}</h2>
  </div>
);

export default AdminOrders;
