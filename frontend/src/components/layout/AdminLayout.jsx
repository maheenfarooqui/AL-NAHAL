import { Suspense } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  Home,
  LogOut,
} from "lucide-react";
import { logoutUser } from "../../api/authApi/authApi";
import { toast } from "react-toastify";
import logo from "../../assets/logo.png";

const AdminLayout = () => {
  const navigate = useNavigate();

  const navItems = [
    {
      name: "Dashboard",
      path: "/admin",
      icon: LayoutDashboard,
      end: true,
    },
    {
      name: "Products",
      path: "/admin/products",
      icon: Package,
    },
    {
      name: "Orders",
      path: "/admin/orders",
      icon: ShoppingBag,
    },
  ];

  const handleLogout = async () => {
    try {
      await logoutUser();
      toast.success("Logged out successfully");
      navigate("/auth");
    } catch {
      toast.error("Logout failed");
    }
  };

  return (
    <div className="min-h-screen bg-[#F9F4F0]-100 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 min-h-screen flex flex-col">
        <div className="p-6 border-b">
          <img
            src={logo}
            alt="Alnahal logo"
            className="w-[160px] md:w-[180px] lg:w-[200px]"
          />
        </div>

        <nav className="flex-1 p-4 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.end}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-lg transition font-heading ${
                    isActive
                      ? "bg-[#5C3939] text-white"
                      : "text-gray-600 hover:bg-gray-100"
                  }`
                }
              >
                <Icon size={20} />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="p-4 border-t space-y-2">
          <button
            onClick={() => navigate("/")}
            className="font-heading w-full flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-gray-100 rounded-lg"
          >
            <Home size={20} />
            Back to Website
          </button>

          <button
            onClick={handleLogout}
            className="font-heading w-full flex items-center gap-3 px-4 py-3 text-red-700 hover:bg-red-50 rounded-lg"
          >
            <LogOut size={20} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0 p-6">
        <Suspense fallback={<div className="py-20 text-center text-[#5A3733]">Loading...</div>}><Outlet /></Suspense>
      </main>
    </div>
  );
};

export default AdminLayout;
