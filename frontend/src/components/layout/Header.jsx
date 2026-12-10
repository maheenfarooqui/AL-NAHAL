import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

import { UserRound, LogOut, ChevronDown } from "lucide-react";

import { toast } from "react-toastify";
import { getCurrentUser, logoutUser } from "../../api/authApi/authApi";
import { useDispatch } from "react-redux";
import {
  initCart,
  setGuestMode,
} from "../../redux/features/cart/cartSlice";
import logo from "../../assets/logo.gif";
import menu from "../../assets/menu.png";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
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

        // Moves any guest cart items into the account, then loads the account cart.
        try {
          await dispatch(initCart({ loggedIn: true })).unwrap();
        } catch (cartError) {
          console.error("Cart fetch failed:", cartError);
        }
      } catch (error) {
        if (active) {
          setUser(null);
          // Guests keep their cart in the browser.
          dispatch(initCart({ loggedIn: false }));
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

      dispatch(setGuestMode());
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
        <Link to="/" aria-label="Al-Nahal home">
          <img
            src={logo}
            alt="Alnahal logo"
            className="w-[160px] md:w-[180px] lg:w-[200px]"
          />
        </Link>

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
              href="/#about"
              onClick={closeMenu}
              className="font-heading text-lg text-[#5A3733] no-underline transition hover:text-[#EB6D2F] md:text-base"
            >
              About Us
            </a>

            <a
              href="/#honeys"
              onClick={closeMenu}
              className="font-heading text-lg text-[#5A3733] no-underline transition hover:text-[#EB6D2F] md:text-base"
            >
              Types of Honey
            </a>

            <Link
              to="/products"
              onClick={closeMenu}
              className={`font-heading text-lg no-underline transition hover:text-[#EB6D2F] md:text-base ${
                location.pathname === "/products" ? "text-[#EB6D2F]" : "text-[#5A3733]"
              }`}
            >
              Store
            </Link>

            <a
              href="/#ourTest"
              onClick={closeMenu}
              className="font-heading text-lg text-[#5A3733] no-underline transition hover:text-[#EB6D2F] md:text-base"
            >
              Testimonials
            </a>

            <a
              href="/#contactOur"
              onClick={closeMenu}
              className="font-heading text-lg text-[#5A3733] no-underline transition hover:text-[#EB6D2F] md:text-base"
            >
              Contact Us
            </a>
          </div>
   {/* Buy Honey */}
          <Link
            to="/products"
            onClick={closeMenu}
            className="rounded-[10px] border-2 border-[#EB6D2F] bg-transparent px-5 py-2.5 font-heading font-bold text-[#5A3733] transition hover:bg-[#EB6D2F] hover:text-white md:ml-5"
          >
            Buy Honey
          </Link>
        
{!checkingAuth && (
  <div className="relative ml-5">
    <button
      type="button"
      onClick={() => setIsProfileOpen(!isProfileOpen)}
      className="cursor-pointer inline-flex items-center gap-2 font-heading text-lg text-[#5A3733] transition hover:text-[#EB6D2F]"
      aria-expanded={isProfileOpen}
      aria-label="Open profile menu"
    >
      <UserRound size={24} strokeWidth={1.8} />

      {user && (
        <span className="cursor-pointer max-w-[120px] truncate">
          {user.username || user.name || user.email?.split("@")[0] || "User"}
        </span>
      )}

      <ChevronDown size={16} />
    </button>

    {isProfileOpen && (
      <div className="absolute right-0 top-full mt-3 w-48 rounded-xl border border-[#E8DCD4] bg-[#F9F4F0] py-2 shadow-lg">
        {user ? (
          <>
            <Link
              to="/my-orders"
              onClick={() => {
                closeMenu();
                setIsProfileOpen(false);
              }}
              className="block px-4 py-3 font-heading text-[#5A3733] no-underline transition hover:bg-[#EFE3DA] hover:text-[#EB6D2F]"
            >
              My Orders
            </Link>

            <button
              type="button"
              onClick={() => {
                setIsProfileOpen(false);
                handleLogout();
              }}
              className="flex w-full items-center gap-2 px-4 py-3 text-left font-heading text-[#5A3733] transition hover:bg-[#EFE3DA] hover:text-[#EB6D2F]"
            >
              <LogOut size={18} />
              Logout
            </button>
          </>
        ) : (
          <Link
            to="/auth"
            onClick={() => {
              closeMenu();
              setIsProfileOpen(false);
            }}
            className="cursor-pointer block px-4 py-3 font-heading text-[#5A3733] no-underline transition  hover:text-[#EB6D2F]"
          >
            Sign Up / Login
          </Link>
        )}
      </div>
    )}
  </div>
)}


       
        </div>
      </nav>
    </header>
  );
};

export default Header;
