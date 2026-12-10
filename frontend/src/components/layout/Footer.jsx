import { Link } from "react-router-dom";
import { FaFacebookF, FaYoutube, FaInstagram } from "react-icons/fa";
import flogo from "../../assets/flogo.webp";

const Footer = () => {
  return (
    <footer className="flex flex-col items-center justify-center gap-[30px] px-5 py-[70px] md:px-[70px] md:py-[100px]">

      {/* Logo */}
      <div className="flex flex-col items-center">
        <img loading="lazy" decoding="async"
          src={flogo}
          width="100"
          height="100"
          alt="Honey Production Company logo"
          className="w-[80px] md:w-[100px]"
        />

        <h1 className="font-heading mt-2 text-center text-[18px] font-normal text-[#7A6A60] md:text-[20px]">
          Honey Production Company
        </h1>
      </div>

      {/* Navigation Links */}
      <div className="flex flex-col items-center justify-center gap-4 md:flex-row md:gap-[23px]">
        <a
          href="/#about"
          className="font-bold text-[#5A3733] no-underline transition-colors duration-200 hover:text-[#B84A14]"
        >
          About Us
        </a>

        <a
          href="/#honeys"
          className="font-bold text-[#5A3733] no-underline transition-colors duration-200 hover:text-[#B84A14]"
        >
          Types of Honey
        </a>

        <Link
          to="/products"
          className="font-bold text-[#5A3733] no-underline transition-colors duration-200 hover:text-[#B84A14]"
        >
          Store
        </Link>

        <a
          href="/#ourTest"
          className="font-bold text-[#5A3733] no-underline transition-colors duration-200 hover:text-[#B84A14]"
        >
          Testimonials
        </a>

        <a
          href="/#contactOur"
          className="font-bold text-[#5A3733] no-underline transition-colors duration-200 hover:text-[#B84A14]"
        >
          Contact Us
        </a>
      </div>

      {/* Social Icons */}
      <div className="flex items-center gap-[10px] text-[20px] text-white">
        <a
          href="#"
          aria-label="Facebook"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-[#C2501A] transition-colors duration-200 hover:bg-[#EDAC1D]"
        >
          <FaFacebookF size={20} strokeWidth={2} />
        </a>

        <a
          href="#"
          aria-label="YouTube"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-[#C2501A] transition-colors duration-200 hover:bg-[#EDAC1D]"
        >
          <FaYoutube size={20} strokeWidth={2} />
        </a>

        <a
          href="#"
          aria-label="Instagram"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-[#C2501A] transition-colors duration-200 hover:bg-[#EDAC1D]"
        >
          <FaInstagram size={20} strokeWidth={2} />
        </a>
      </div>

      {/* Copyright */}
      <div className="text-center">
        <p className="text-xs text-[#7A6A60] md:text-sm font-body">
          © Created by Maheen Zuhra All rights Reserved
        </p>
      </div>

    </footer>
  );
};

export default Footer;
