import { useState, useEffect, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

import { UserRound, LogOut, ChevronDown, Package, LogIn, X } from "lucide-react";

import { toast } from "react-toastify";
import { getCurrentUser, logoutUser } from "../../api/authApi/authApi";
import { useDispatch } from "react-redux";
import {
  initCart,
  setGuestMode,
} from "../../redux/features/cart/cartSlice";
import logo from "../../assets/logo.webp";
import menu from "../../assets/menu.png";

const navLinkClass =
  "font-heading text-lg text-[#5A3733] no-underline transition hover:text-[#B84A14] lg:text-base";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const profileRef = useRef(null);
  const dispatch = useDispatch();

  const location = useLocation();
  const navigate = useNavigate();

  const closeMenu = () => {
    setIsMenuOpen(false);
    setIsProfileOpen(false);
  };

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
      } catch {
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

    checkUser();

    return () => {
      active = false;
    };
  }, [location.pathname]);

  // Stop the page behind the mobile menu from scrolling.
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  // Close the profile dropdown on outside click / Escape.
  useEffect(() => {
    if (!isProfileOpen) return;

    const onPointerDown = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setIsProfileOpen(false);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === "Escape") setIsProfileOpen(false);
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isProfileOpen]);

  // Back on desktop width: reset the mobile menu.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = (e) => e.matches && setIsMenuOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const handleLogout = async () => {
    try {
      await logoutUser();

      dispatch(setGuestMode());
      setUser(null);
      closeMenu();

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

  const displayName =
    user?.username || user?.name || user?.email?.split("@")[0] || "User";

  const dropdownItemClass =
    "flex w-full items-center gap-3 px-4 py-3 text-left font-heading text-base text-[#5A3733] no-underline transition hover:bg-[#EFE3DA] hover:text-[#B84A14]";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[1150] transition-all duration-300 ease-out ${
        scrolled
          ? "border-b border-[#5A3733] bg-[#F9F4F0]"
          : ""
      }`}
    >
      <nav className="flex items-center justify-between px-5 py-3 md:px-10 xl:px-[70px]">
        {/* Logo */}
        <Link to="/" aria-label="Al-Nahal home" className="relative z-[1001]">
          <img
            src={logo}
            alt="Alnahal logo"
            width="200"
            height="69"
            className="h-auto w-[140px] sm:w-[160px] lg:w-[170px] xl:w-[200px]"
          />
        </Link>

        {/* Hamburger */}
        <button
          type="button"
          onClick={() => setIsMenuOpen((open) => !open)}
          className="relative z-[1001] flex h-11 w-11 items-center justify-center border-none bg-transparent p-0 text-[#5A3733] lg:hidden"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? (
            <X size={32} strokeWidth={2} />
          ) : (
            <img src={menu} alt="" width="42" height="42" className="w-[42px]" />
          )}
        </button>

        {/* Navigation */}
        <div
          className={`
            fixed inset-0 z-[1000]
            flex h-[100dvh] w-full flex-col
            items-start justify-start
            gap-7 overflow-y-auto bg-[#F9F4F0]
            px-6 pb-10 pt-[100px]
            transition-[transform,visibility] duration-300 ease-in-out
            lg:static lg:h-auto lg:w-auto lg:overflow-visible
            lg:translate-x-0 lg:flex-row
            lg:items-center lg:gap-0
            lg:bg-transparent lg:p-0
            ${isMenuOpen ? "visible translate-x-0" : "invisible translate-x-full lg:visible lg:translate-x-0"}
          `}
        >
          {/* Links */}
          <div className="flex w-full flex-col items-start gap-5 lg:w-auto lg:flex-row lg:items-center lg:gap-4 xl:gap-[30px]">
            <a href="/#about" onClick={closeMenu} className={navLinkClass}>
              About Us
            </a>

            <a href="/#honeys" onClick={closeMenu} className={navLinkClass}>
              Types of Honey
            </a>

            <Link
              to="/products"
              onClick={closeMenu}
              className={`${navLinkClass} ${
                location.pathname === "/products" ? "!text-[#B84A14]" : ""
              }`}
            >
              Store
            </Link>

            <a href="/#ourTest" onClick={closeMenu} className={navLinkClass}>
              Testimonials
            </a>

            <a href="/#contactOur" onClick={closeMenu} className={navLinkClass}>
              Contact Us
            </a>
          </div>

          {/* Buy Honey */}
          <Link
            to="/products"
            onClick={closeMenu}
            className="w-full rounded-[10px] border-2 border-[#EB6D2F] bg-transparent px-5 py-2.5 text-center font-heading font-bold whitespace-nowrap text-[#5A3733] transition hover:bg-[#C2501A] hover:text-white lg:ml-4 lg:w-auto xl:ml-5"
          >
            Buy Honey
          </Link>

          {/* Profile */}
          {!checkingAuth && (
            <div
              ref={profileRef}
              className="relative w-full border-t border-[#E8DCD4] pt-5 lg:ml-4 lg:w-auto lg:border-0 xl:ml-5 lg:pt-0"
            >
              <button
                type="button"
                onClick={() => setIsProfileOpen((open) => !open)}
                className="flex w-full cursor-pointer items-center gap-2 font-heading text-lg text-[#5A3733] transition hover:text-[#B84A14] lg:w-auto lg:text-base"
                aria-expanded={isProfileOpen}
                aria-haspopup="menu"
                aria-label={`${user ? displayName : "Account"} menu`}
              >
                <UserRound size={24} strokeWidth={1.8} className="shrink-0" />

                <span className="min-w-0 truncate lg:hidden xl:inline xl:max-w-[120px]">
                  {user ? displayName : "Account"}
                </span>

                <ChevronDown
                  size={16}
                  className={`ml-auto shrink-0 transition-transform duration-200 lg:ml-0 ${
                    isProfileOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {isProfileOpen && (
                <div
                  role="menu"
                  className="mt-3 w-full overflow-hidden rounded-xl border border-[#E8DCD4] bg-white py-1 shadow-sm lg:absolute lg:right-0 lg:top-full lg:w-52 lg:bg-[#F9F4F0] lg:shadow-lg"
                >
                  {user ? (
                    <>
                      <div className="border-b border-[#E8DCD4] px-4 py-3 lg:hidden">
                        <p className="truncate font-body text-sm text-[#7C6F69]">
                          Signed in as
                        </p>
                        <p className="truncate font-heading text-base text-[#5A3733]">
                          {user.email || displayName}
                        </p>
                      </div>

                      <Link
                        to="/my-orders"
                        role="menuitem"
                        onClick={closeMenu}
                        className={dropdownItemClass}
                      >
                        <Package size={18} />
                        My Orders
                      </Link>

                      <button
                        type="button"
                        role="menuitem"
                        onClick={handleLogout}
                        className={`${dropdownItemClass} cursor-pointer`}
                      >
                        <LogOut size={18} />
                        Logout
                      </button>
                    </>
                  ) : (
                    <Link
                      to="/auth"
                      role="menuitem"
                      onClick={closeMenu}
                      className={dropdownItemClass}
                    >
                      <LogIn size={18} />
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
