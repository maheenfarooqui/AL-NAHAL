import Honeybee from "../layout/Honeybee";
import SecondHoneyBee from "../layout/SecondHoneyBee";

// Lives in /public so index.html can preload it (it is the largest thing on screen).
const heroImage = "/hero.webp";

const Hero = () => {
  return (
    <section className="mt-20 relative flex min-h-[calc(100vh-100px)] flex-col items-center justify-between gap-10 px-5 py-10 md:flex-row md:px-10 md:py-2 lg:px-[70px]">
    <Honeybee className="left-5 top-20" />
     <SecondHoneyBee className="left-180 bottom-28" /> 
      {/* Hero Text */}
      <div className="flex w-full flex-col items-center text-center md:w-1/2 md:items-start md:text-left">
        <span className="font-heading text-sm font-bold tracking-[2px] text-[#B84A14] md:text-base">
          100% ORGANIC HONEY
        </span>

        <h1 className="relative inline-block font-heading mt-3 text-5xl font-bold leading-none text-[#5A3733] sm:text-6xl md:text-7xl lg:text-8xl after:absolute after:bottom-0 after:left-0 after:h-[5px] after:w-[50px] after:rounded-sm after:bg-[#EB6D2F]">
          ALNAHAL
        </h1>

        <p className="mt-5 max-w-[550px] font-['Open_Sans'] text-sm leading-7 text-[#5A3733] md:text-base">
          We offer a pure and natural assortment of raw honey, harvested fresh
          from our honeycombs across Pakistan. Order today and enjoy the taste
          of nature!
        </p>

        <a
          href="#stor"
          className="mt-7 rounded-[10px] bg-[#C2501A] px-7 py-3 font-['Open_Sans'] font-bold text-white no-underline transition-colors duration-200 hover:bg-[#EDAC1D]"
        >
          Buy Now
        </a>
      </div>
      {/* Hero Image */}
      <div className="flex w-full items-center justify-center md:w-1/2">
        <img
          src={heroImage}
          width="499"
          height="457"
          fetchPriority="high"
          alt="Honey Image"
          className="h-auto w-full max-w-[500px] object-contain"
        />
      </div>

    </section>
  );
};

export default Hero;