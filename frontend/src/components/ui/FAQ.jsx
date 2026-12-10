
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import honeyImage from "../../assets/honey-faq.webp";
import honeyImageSmall from "../../assets/honey-faq-450.webp";
import HoneyAnim from "../layout/HoneyAnim";

const faqs = [
  {
    question: "What is raw honey?",
    answer:
      "Raw honey is honey in its natural form, collected from the hive with minimal processing to preserve its natural taste, aroma, and characteristics.",
  },
  {
    question: "Can your honey cause allergies?",
    answer:
      "Honey may cause allergic reactions in some people. If you have known allergies or are unsure whether honey is suitable for you, consult a healthcare professional.",
  },
  {
    question: "What payment options do you provide?",
    answer:
      "We offer Cash on Delivery for your convenience. Available payment methods will be confirmed during checkout.",
  },
  {
    question: "Do you charge for delivery?",
    answer:
      "Yes, delivery charges are applicable according to your area. Our team will confirm the exact delivery charges on call before your order is dispatched.",
  },
  {
    question: "Why does the assortment change sometimes?",
    answer:
      "Our honey selection can change depending on seasonal availability, harvests, and stock. This helps us offer honey varieties as they become available.",
  },
];

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <section className="bg-[#faf4f0] px-5 py-16 md:px-10 lg:px-16 lg:py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2 lg:gap-14">
        {/* Left: Honey Image */}
        <div className="flex items-center justify-center">
          <img loading="lazy" decoding="async"
            src={honeyImage}
            srcSet={`${honeyImageSmall} 450w, ${honeyImage} 900w`}
            sizes="(min-width: 1024px) 600px, calc(100vw - 40px)"
            width="900"
            height="1000"
            alt="Golden honeycomb with a wooden honey dipper"
            className="h-auto w-full max-w-[600px] object-contain"
          />
        </div>

        {/* Right: FAQ Content */}
       
<div className="w-full">
  <span className="mb-4 block font-body text-sm font-bold tracking-wider text-[#B84A14]">
    FAQ
  </span>

  <h1 className="relative mb-6 inline-block pb-3 font-heading text-4xl font-bold text-[#5A3733] after:absolute after:bottom-0 after:left-0 after:h-[5px] after:w-[86px] after:rounded-sm after:bg-[#EB6D2F] sm:text-5xl md:text-6xl">
    Honey FAQs
     <HoneyAnim className="left-[70px]" /> 
  </h1>

  <p className="mb-10 text-lg leading-relaxed text-[#343434] sm:text-xl font-body">
    Below are the most popular questions from our clients.
  </p>

  <div>
    {faqs.map((faq, index) => {
      const isOpen = activeIndex === index;

      return (
        <div
          key={faq.question}
          className="border-b border-[#d9cbc4]"
        >
          <button
            type="button"
            onClick={() => setActiveIndex(isOpen ? null : index)}
            aria-expanded={isOpen}
            className="flex w-full items-center justify-between gap-4 py-5 text-left text-lg font-bold text-[#603b36] transition-colors hover:text-[#B84A14] sm:text-xl"
          >
            <span>{faq.question}</span>

            <ChevronDown
              size={23}
              className={`shrink-0 transition-transform duration-300 ${
                isOpen ? "rotate-180 text-[#B84A14]" : ""
              }`}
            />
          </button>

          <div
            className={`grid transition-all duration-300 font-body ${
              isOpen
                ? "grid-rows-[1fr] opacity-100"
                : "grid-rows-[0fr] opacity-0"
            }`}
          >
            <div className="overflow-hidden">
              <p className="pb-5 pr-4 text-base leading-7 text-[#5e5652]">
                {faq.answer}
              </p>
            </div>
          </div>
        </div>
      );
    })}
  </div>
</div>

      </div>
    </section>
  );
}
