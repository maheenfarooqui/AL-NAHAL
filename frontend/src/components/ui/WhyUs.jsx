import honeybeeFarming from "../../assets/honeybeefarming.webp";
import honeybeeFarmingSmall from "../../assets/honeybeefarming-420.webp";
import happyBee from "../../assets/hapybee.webp";
import certified from "../../assets/certified.webp";
import fastDelivery from "../../assets/fastdelivery.webp";

const features = [
  {
    id: 1,
    image: happyBee,
    imageAlt: "Happy honeybee",
    title: "Natural Environment",
    description:
      "Our swaths are located in ecologically clean areas in Pakistan. The bees feel really happy there!",
  },
  {
    id: 2,
    image: certified,
    imageAlt: "Certified honey production",
    title: "Certified Honey Production",
    description:
      "We produce 100% organic raw honey without pasteurization or filtration processes.",
  },
  {
    id: 3,
    image: fastDelivery,
    imageAlt: "Fast delivery",
    title: "Fast Shipping",
    description:
      "We are really fast at shipping, so you can enjoy our honey in a couple of days after your order!",
  },
];

const WhyUs = () => {
  return (
    <section
      id="about"
      className="flex flex-col items-center gap-10 px-5 py-16 md:px-10 md:py-20 lg:flex-row lg:gap-16 lg:px-[70px] lg:py-[100px]"
    >
      {/* Left Image */}
      <div className="w-full lg:w-1/2">
        <img loading="lazy" decoding="async"
          src={honeybeeFarming}
          srcSet={`${honeybeeFarmingSmall} 420w, ${honeybeeFarming} 756w`}
          sizes="(min-width: 1024px) 550px, calc(100vw - 40px)"
          width="756"
          height="811"
          alt="Honeybee farming"
          className="mx-auto w-full max-w-[550px] rounded-xl object-cover"
        />
      </div>

      {/* Right Content */}
      <div className="w-full lg:w-1/2">
        {/* Heading and Description */}
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <span className="font-body text-sm font-bold tracking-wider text-[#B84A14]">
            WHY CHOOSE US
          </span>

          <h1 className="relative mt-3 inline-block pb-3 font-heading text-4xl font-bold text-[#5A3733] after:absolute after:bottom-0 after:left-0 after:h-[5px] after:w-[50px] after:rounded-sm after:bg-[#EB6D2F] sm:text-5xl md:text-6xl">
            About ALNAHAL
          </h1>

          <p className="mt-5 max-w-[600px] font-body text-sm leading-7 text-[#41393F] md:text-base">
            We manage multiple swaths across Pakistan and bottle our honey
            with great care, bringing you pure and natural sweetness in every
            jar.
          </p>
        </div>

        {/* Features */}
        <div className="mt-8 flex flex-col gap-7">
          {features.map((feature) => (
            <div
              key={feature.id}
              className="flex items-start gap-4"
            >
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#F9F4F0] p-2 sm:h-30 sm:w-30">
                <img loading="lazy" decoding="async"
                  src={feature.image}
                  width="120"
                  height="120"
                  alt={feature.imageAlt}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex-1">
                <h2 className="font-heading text-xl font-bold text-[#5A3733] sm:text-2xl">
                  {feature.title}
                </h2>

                <p className="mt-2 font-body text-sm leading-7 text-[#41393F] md:text-base">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyUs;