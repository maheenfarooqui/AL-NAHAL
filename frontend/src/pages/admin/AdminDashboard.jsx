import { useEffect, useState } from "react";
import { Package, ShoppingBag, Clock, CheckCircle } from "lucide-react";
import { getProducts } from "../../api/productApi/productApi";
import { getAllOrders } from "../../api/orderApi/orderApi";
import { useNavigate } from "react-router-dom";

const AdminDashboard = () => {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [productResponse, orderResponse] = await Promise.all([
          getProducts({ fresh: true }),
          getAllOrders(),
        ]);

        setProducts(productResponse.products || []);
        setOrders(orderResponse.orders || []);
      } catch (error) {
        console.error("Dashboard data error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const pendingOrders = orders.filter(
    (order) => order.orderStatus === "PLACED",
  ).length;

  const deliveredOrders = orders.filter(
    (order) => order.orderStatus === "DELIVERED",
  ).length;

  const stats = [
    {
      title: "Total Products",
      value: products.length,
      icon: Package,
    },
    {
      title: "Total Orders",
      value: orders.length,
      icon: ShoppingBag,
    },
    {
      title: "Pending Orders",
      value: pendingOrders,
      icon: Clock,
    },
    {
      title: "Delivered Orders",
      value: deliveredOrders,
      icon: CheckCircle,
    },
  ];

  if (loading) {
    return <p className="text-gray-500">Loading dashboard...</p>;
  }

  return (
    <div className="bg-[#F9F4F0]">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[#5C3939] font-heading">
          Dashboard Overview
        </h1>
        <p className="text-gray-500 mt-1">
          Welcome to your Al-Nahal admin panel.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="bg-white p-6 rounded-xl border border-gray-200"
            >
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-sm text-gray-500">{stat.title}</p>
                  <h2 className="text-3xl font-bold mt-2 text-[#5C3939] font-heading">
                    {stat.value}
                  </h2>
                </div>

                <div className="bg-gray-100 p-3 rounded-lg">
                  <Icon size={24} className="text-gray-700" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Orders */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="p-5 border-b flex justify-between items-center">
          <h2 className="font-bold text-lg text-[#5C3939] font-heading">
            Recent Orders
          </h2>

          <button
            onClick={() => navigate("/admin/orders")}
            className="cursor-pointer text-sm text-blue-600 hover:underline"
          >
            View All
          </button>
        </div>

        {orders.length === 0 ? (
          <p className="p-6 text-gray-500">No orders yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50 text-gray-500 text-sm">
                <tr>
                  <th className="p-4">Order ID</th>
                  <th className="p-4">Customer</th>
                  <th className="p-4">Amount</th>
                  <th className="p-4">Status</th>
                </tr>
              </thead>

              <tbody>
                {orders.slice(0, 5).map((order) => (
                  <tr key={order._id} className="border-t">
                    <td className="p-4 text-sm">#{order._id.slice(-6)}</td>

                    <td className="p-4 text-sm">
                      {order.shippingAddress?.fullName || "Customer"}
                    </td>

                    <td className="p-4 text-sm">Rs. {order.totalAmount}</td>

                    <td className="p-4 text-sm">
                      <span className="bg-gray-100 px-3 py-1 rounded-full text-xs">
                        {order.orderStatus}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
