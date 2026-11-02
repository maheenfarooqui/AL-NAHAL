import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { UserRound, LogOut } from "lucide-react";
import { toast } from "react-toastify";
import { getCurrentUser, logoutUser } from "../../api/authApi/authApi";
import { useDispatch } from "react-redux";
import {
  fetchCartFromServer,
  clearCart,
} from "../../redux/features/cart/cartSlice";
import logo from "../../assets/logo.gif";
import menu from "../../assets/menu.png";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dispatch = useDispatch();

  const closeMenu = () => {
    setIsMenuOpen(false);
  };
  const [user, setUser] = useState(null);
  const [checkingAuth, setCheckingAuth] = useState(true);

  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    let active = true;

    const checkUser = async () => {
      try {
        const response = await getCurrentUser();

        if (!active) return;

        setUser(response.user);

        try {
          await dispatch(fetchCartFromServer()).unwrap();
        } catch (cartError) {
          console.error("Cart fetch failed:", cartError);
        }
      } catch (error) {
        if (active) {
          setUser(null);
          dispatch(clearCart());
        }
      } finally {
        if (active) {
          setCheckingAuth(false);
        }
      }
    };

    setCheckingAuth(true);
    checkUser();

    return () => {
      active = false;
    };
  }, [location.pathname]);

  const handleLogout = async () => {
    try {
      await logoutUser();

      dispatch(clearCart());
      setUser(null);
      setIsMenuOpen(false);

      toast.success("Logged out successfully!");
      navigate("/");
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Logout failed. Please try again.",
      );
    }
  };
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ease-out ${
        scrolled
          ? "border-b border-[#5A3733] bg-[#F9F4F0] backdrop-blur-xl"
          : ""
      }`}
    >
      {/* <header className="w-full "> */}
      <nav className="flex items-center justify-between px-5 py-3 md:px-10 lg:px-[70px]">
        {/* Logo */}
        <img
          src={logo}
          alt="Alnahal logo"
          className="w-[160px] md:w-[180px] lg:w-[200px]"
        />

        {/* Hamburger */}
        <button
          type="button"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="relative z-[1001] block border-none bg-transparent p-0 md:hidden"
          aria-label="Toggle menu"
          aria-expanded={isMenuOpen}
        >
          <img src={menu} alt="menu" className="w-[42px]" />
        </button>

        {/* Navigation */}
        <div
          className={`
            fixed right-0 top-0 z-[1000]
            flex h-screen w-full flex-col
            items-start justify-start
            gap-7 bg-[#F9F4F0]
            px-6 pt-[110px]
            transition-transform duration-300 ease-in-out
            md:static md:h-auto md:w-auto
            md:translate-x-0 md:flex-row
            md:items-center md:gap-0
            md:bg-transparent md:p-0
            ${isMenuOpen ? "translate-x-0" : "translate-x-full"}
          `}
        >
          {/* Links */}
          <div className="flex w-full flex-col items-start gap-5 md:w-auto md:flex-row md:items-center md:gap-[30px]">
            <a
              href="#about"
              onClick={closeMenu}
              className="font-heading text-lg text-[#5A3733] no-underline transition hover:text-[#EB6D2F] md:text-base"
            >
              About Us
            </a>

            <a
              href="#honeys"
              onClick={closeMenu}
              className="font-heading text-lg text-[#5A3733] no-underline transition hover:text-[#EB6D2F] md:text-base"
            >
              Types of Honey
            </a>

            <a
              href="#stor"
              onClick={closeMenu}
              className="font-heading text-lg text-[#5A3733] no-underline transition hover:text-[#EB6D2F] md:text-base"
            >
              Store
            </a>

            <a
              href="#ourTest"
              onClick={closeMenu}
              className="font-heading text-lg text-[#5A3733] no-underline transition hover:text-[#EB6D2F] md:text-base"
            >
              Testimonials
            </a>

            <a
              href="#contactOur"
              onClick={closeMenu}
              className="font-heading text-lg text-[#5A3733] no-underline transition hover:text-[#EB6D2F] md:text-base"
            >
              Contact Us
            </a>
          </div>

          {!checkingAuth && user && (
            <Link
              to="/my-orders"
              onClick={closeMenu}
              className="ml-5 font-heading text-lg text-[#5A3733] transition hover:text-[#EB6D2F] md:text-base"
            >
              My Orders
            </Link>
          )}

          {!checkingAuth &&
            (user ? (
              <button
                type="button"
                onClick={handleLogout}
                className="ml-5 inline-flex items-center gap-2 font-heading text-lg text-[#5A3733] transition hover:text-[#EB6D2F] md:text-base"
              >
                <LogOut size={22} />
                Logout
              </button>
            ) : (
              <Link
                to="/auth"
                onClick={closeMenu}
                aria-label="Sign up or login"
                className="ml-5 inline-flex items-center gap-2 font-heading text-lg text-[#5A3733] transition hover:text-[#EB6D2F] md:text-base"
              >
                <UserRound size={23} strokeWidth={1.8} />
                Sign Up
              </Link>
            ))}

          {/* Buy Honey */}
          <button
            onClick={closeMenu}
            className="rounded-[10px] border-2 border-[#EB6D2F] bg-transparent px-5 py-2.5 font-heading font-bold text-[#5A3733] transition hover:bg-[#EB6D2F] hover:text-white md:ml-5"
          >
            <a href="#stor">Buy Honey</a>
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Header;
