import { useEffect, useRef } from "react";
import bg from "../../assets/bg.webp";
import tick from "../../assets/tick.png";
import img1 from "../../assets/img1.svg";
import img2 from "../../assets/img2.svg";
import img3 from "../../assets/img3.svg";
import img4 from "../../assets/img4.svg";

const honeyFlavors = [
  {
    id: 1,
    image: img1,
    name: "Clover Honey",
    description:
      "Thick honey is produced by honeybees that collect the nectar of clover plants. Mild in taste and light in color.",
  },
  {
    id: 2,
    image: img2,
    name: "Buckwheat Honey",
    description:
      "It is highly nutritious amber-colored honey with a slight reddish tint. It has a pleasant sweet taste.",
  },
  {
    id: 3,
    image: img3,
    name: "Wildflower Honey",
    description:
      "It is also known as polyfloral honey. It is made from the nectar of different species of flowers or blossoms.",
  },
  {
    id: 4,
    image: img4,
    name: "Citrus Blossom Honey",
    description:
      "This honey is sweet and relatively thick, a perfect match for your tea or toast. It is the best association with California!",
  },
];

const benefits = [
  "It is good for your digestive system.",
  "Raw honey is rich in antioxidants.",
  "Honey has beneficial effects on heart health.",
  "It improves the cholesterol rate.",
];

const HoneyType = () => {
  const carouselRef = useRef(null);

  const scrollCarousel = (direction) => {
    const carousel = carouselRef.current;

    if (!carousel) return;

    const card = carousel.querySelector("[data-honey-card]");
    if (!card) return;

    const gap = 24;
    const distance = card.getBoundingClientRect().width + gap;

    const maxScroll = carousel.scrollWidth - carousel.clientWidth;
    const atEnd = carousel.scrollLeft >= maxScroll - 5;
    const atStart = carousel.scrollLeft <= 5;

    if (direction === "next" && atEnd) {
      carousel.scrollTo({ left: 0, behavior: "smooth" });
    } else if (direction === "prev" && atStart) {
      carousel.scrollTo({ left: maxScroll, behavior: "smooth" });
    } else {
      carousel.scrollBy({
        left: direction === "next" ? distance : -distance,
        behavior: "smooth",
      });
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      scrollCarousel("next");
    }, 3500);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <img loading="lazy" decoding="async"
        src={bg}
        width="1200"
        height="72"
        alt=""
        aria-hidden="true"
        className="block h-auto w-full object-cover"
      />

      <section
        id="honeys"
        className="flex flex-col gap-12 overflow-hidden bg-[#F7BD00] px-5 py-16 md:px-10 md:py-20 lg:flex-row lg:items-center lg:gap-12 lg:px-[70px] lg:py-[100px]"
      >
        {/* LEFT SIDE */}
        <div className="w-full lg:w-[42%]">
          <div>
            <span className="font-body text-sm font-bold tracking-wider text-[#5A3733]">
              TYPES OF HONEY
            </span>

            <h1 className="relative mt-3 inline-block pb-3 font-heading text-4xl font-bold leading-tight text-[#5A3733] after:absolute after:bottom-0 after:left-0 after:h-[5px] after:w-[50px] after:rounded-sm after:bg-[#EB6D2F] sm:text-5xl">
              TOP HONEY FLAVORS FROM OUR SWATHS
            </h1>

            <p className="mt-5 font-body text-sm leading-7 text-[#41393F] md:text-base">
              Honey is a versatile source of vitamins and useful materials for
              your health.
            </p>
          </div>

          <ul className="mt-7 flex flex-col gap-4">
            {benefits.map((benefit) => (
              <li
                key={benefit}
                className="flex items-start gap-3 font-body text-sm leading-6 text-[#41393F] md:text-base"
              >
                <img loading="lazy" decoding="async"
                  src={tick}
                  width="20"
                  height="20"
                  alt=""
                  aria-hidden="true"
                  className="mt-1 h-5 w-5 shrink-0 object-contain"
                />
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* RIGHT SIDE: AUTO-SLIDING CAROUSEL */}
        <div className="w-full min-w-0 lg:w-[58%]">
          <div
            ref={carouselRef}
            className="flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {honeyFlavors.map((flavor) => (
              <article
                key={flavor.id}
                data-honey-card
                className="bg-white flex w-full shrink-0 snap-start flex-col items-center rounded-sm bg-[#F9F4F0] p-6 text-center shadow-sm sm:w-[calc(50%-12px)]"
              >
                <div className="flex h-25 w-full items-center justify-center">
                  <img loading="lazy" decoding="async"
                    src={flavor.image}
                    width="100"
                    height="100"
                    alt={flavor.name}
                    className="h-full w-full object-contain"
                  />
                </div>

                <h2 className="mt-5 font-heading text-2xl font-bold text-[#5A3733]">
                  {flavor.name}
                </h2>

                <p className="mt-3 flex-1 font-body text-sm leading-7 text-[#41393F]">
                  {flavor.description}
                </p>

                <a
                  href="#stor"
                  className="mt-6 inline-flex rounded-[10px] bg-[#C2501A] px-6 py-3 font-body font-bold text-white no-underline transition-colors duration-200 hover:bg-[#EDAC1D]"
                >
                  Shop Now
                </a>
              </article>
            ))}
          </div>

          {/* Carousel Controls */}
          <div className="mt-4 flex items-center justify-center gap-5">
            <button
              type="button"
              onClick={() => scrollCarousel("prev")}
              aria-label="Previous honey flavors"
              className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#EB6D2F] text-xl text-[#5A3733] transition-colors hover:bg-[#C2501A] hover:text-white"
            >
              &#10094;
            </button>

            <span className="font-body text-sm text-[#5A3733]">
              Explore our honey flavors
            </span>

            <button
              type="button"
              onClick={() => scrollCarousel("next")}
              aria-label="Next honey flavors"
              className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#EB6D2F] text-xl text-[#5A3733] transition-colors hover:bg-[#C2501A] hover:text-white"
            >
              &#10095;
            </button>
          </div>
        </div>
      </section>
    </>
  );
};

export default HoneyType;
