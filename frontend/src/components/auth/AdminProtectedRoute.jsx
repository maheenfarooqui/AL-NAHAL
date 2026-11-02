
import { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { getCurrentUser } from "../../api/authApi/authApi";

const AdminProtectedRoute = () => {
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    const checkAdmin = async () => {
      try {
        const response = await getCurrentUser();

        if (response.user?.role === "admin") {
          setStatus("admin");
        } else {
          setStatus("user");
        }
      } catch (error) {
        setStatus("guest");
      }
    };

    checkAdmin();
  }, []);

  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Checking admin access...
      </div>
    );
  }

  if (status === "guest") {
    return <Navigate to="/auth" replace />;
  }

  if (status === "user") {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};

export default AdminProtectedRoute;
