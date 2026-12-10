import nadia from "../../assets/nadia.jpeg";
import ali from "../../assets/ali.jpeg";
import sara from "../../assets/sara.jpeg";
import usman from "../../assets/usman.jpeg";
import ayasha from "../../assets/ayasha.jpg";
import { useEffect, useRef } from "react";

const testimonials = [
  {
    name: "Nadia Khan",
    image: nadia,
    review:
      "This is great honey, 100% natural! It is not the first time I order honey from this company, and every time I know that I will get delicious, high-quality, not crystallized honey. It is delicious and my children also like this honey!",
  },
  {
    name: "Ali Raza",
    image: ali,
    review:
      "I love the taste of this honey. Very smooth and fresh. I mostly use it in tea and lemon water. Packaging is also very good!",
  },
  {
    name: "Sara Ahmed",
    image: sara,
    review:
      "Best honey I have tried so far. It feels pure and natural. My kids enjoy it on bread and it gives a healthy energy boost.",
  },
  {
    name: "Usman Ali",
    image: usman,
    review:
      "Excellent quality honey! I use it in smoothies and desserts. Totally worth the price and highly recommended to others.",
  },
  {
    name: "Ayesha Khan",
    image: ayasha,
    review:
      "Very natural and tasty honey. I also gifted it to my family members and they loved it. Will definitely order again.",
  },
];

function Testimonials() {
    const sliderRef = useRef(null);

  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let animationId = null;
    let lastTime = 0;
    const speed = 30; // pixels per second

    const animate = (time) => {
      if (lastTime) {
        const delta = time - lastTime;
        slider.scrollLeft += (speed * delta) / 1000;

        // End par pohanch kar dobara start
        if (
          slider.scrollLeft + slider.clientWidth >=
          slider.scrollWidth - 2
        ) {
          slider.scrollLeft = 0;
        }
      }

      lastTime = time;
      animationId = requestAnimationFrame(animate);
    };

    // Only run the auto-scroll while the slider is on screen (saves battery/CPU).
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && animationId === null) {
        lastTime = 0;
        animationId = requestAnimationFrame(animate);
      } else if (!entry.isIntersecting && animationId !== null) {
        cancelAnimationFrame(animationId);
        animationId = null;
      }
    });
    observer.observe(slider);

    return () => {
      observer.disconnect();
      if (animationId !== null) cancelAnimationFrame(animationId);
    };
  }, []);
  return (
    <section
      id="ourTest"
      className="overflow-hidden bg-[#5A3733] pb-[100px] mt-16"
    >
      <div className="flex flex-col items-center gap-5 px-5 py-16 text-center sm:px-8 sm:py-20 lg:px-[50px] lg:py-[100px]">
        <span className="font-body text-sm font-bold tracking-wider text-[#EDAC1D]">
          TESTIMONIALS
        </span>

        <h2 className="relative inline-block pb-3 font-heading text-3xl font-bold text-white sm:text-4xl lg:text-[60px]">
          WHAT OUR CLIENTS SAY
          <span className="absolute bottom-0 left-0 h-[5px] w-[50px] rounded-sm bg-[#EDAC1D]" />
        </h2>

        <p className="max-w-3xl font-body text-base leading-7 text-white sm:text-lg">
          We are glad that our honey is to our clients&apos; liking. Your
          reviews and warm words of appreciation make us better!
        </p>
      </div>

     <div
  ref={sliderRef}
  className="flex gap-6 overflow-x-auto px-5 pb-5 sm:gap-8 sm:px-8 lg:gap-[50px] lg:px-[100px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
> {testimonials.map((testimonial) => (
          <div
            key={testimonial.name}
            className="flex w-[85vw] shrink-0 flex-col items-center gap-6 bg-[#663B36] px-6 py-8 shadow-[0_4px_15px_rgba(0,0,0,0.1)] sm:w-[400px] sm:px-8 sm:py-10 lg:w-[450px] lg:gap-[30px] lg:px-10 lg:py-10"
          >
            <img loading="lazy" decoding="async"
              src={testimonial.image}
              width="100"
              height="100"
              alt={testimonial.name}
              className="h-[100px] w-[100px] shrink-0 rounded-full border-4 border-[#EB6D2F] object-cover"
            />

            <h3 className="font-heading text-xl font-bold text-[#EDAC1D]">
              {testimonial.name}
            </h3>

            <p className="font-body text-center text-base leading-7 text-white">
              {`“${testimonial.review}”`}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;