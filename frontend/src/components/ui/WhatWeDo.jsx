import React from "react";
import honeybee from "../../assets/honeybee.png";
import honey from "../../assets/honey.png";
import honeycomb from "../../assets/honeycomb.png";

import { motion } from "framer-motion";
import HoneyAnim from "../layout/HoneyAnim";
const services = [
  {
    id: 1,
    image: honeybee,
    imageAlt: "Honeybee and honey production",
    title: "Honey Production",
    description:
      "We produce pure, natural honey, from hive to jar, then deliver it fresh to you.",
  },
  {
    id: 2,
    image: honey,
    imageAlt: "Natural honey jar",
    title: "Honey Shop",
    description:
      "Order our honey online and get it delivered straight to your doorstep.",
  },
  {
    id: 3,
    image: honeycomb,
    imageAlt: "Honeycomb",
    title: "Honey Supply",
    description:
      "Buy in bulk and resell with confidence, premium honey, directly from us.",
  },
];

const WhatWeDo = () => {
  return (
    <section className="flex flex-col items-center gap-5 px-5 py-16 md:px-10 md:py-20 lg:px-[70px] lg:py-[100px]">
      {/* Section Heading */}
      <span className="font-body text-sm font-bold tracking-wider text-[#EB6D2F]">
        SERVICES
      </span>

      <h1 className="relative inline-block pb-2 font-heading text-4xl font-bold text-[#5A3733] after:absolute after:bottom-0 after:left-0 after:h-[5px] after:w-[50px] after:rounded-sm after:bg-[#EB6D2F] sm:text-5xl md:text-6xl">
        WHAT WE DO
       <HoneyAnim className="left-[70px]" />
      </h1>

      <p className="max-w-[700px] text-center font-body text-sm leading-7 text-[#41393F] md:text-base lg:text-lg">
        Our trusted company is engaged with everything related to honey and its
        production. Learn more below about our services.
      </p>

      {/* Service Cards */}

      {/* Service Cards */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: 0.2,
            },
          },
        }}
        className="mt-8 grid w-full max-w-6xl grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3"
      >
        {services.map((service) => (
          <motion.div
            key={service.id}
            variants={{
              hidden: {
                opacity: 0,
                y: 70,
              },
              visible: {
                opacity: 1,
                y: 0,
              },
            }}
            transition={{
              duration: 0.7,
              ease: "easeOut",
            }}
            className="flex flex-col items-center rounded-sm bg-white px-6 py-10 text-center transition duration-300 hover:-translate-y-2 hover:shadow-lg"
          >
            <img
              src={service.image}
              alt={service.imageAlt}
              className="mb-5 h-25 w-25 object-contain"
            />

            <h2 className="font-heading text-2xl font-bold text-[#5A3733]">
              {service.title}
            </h2>

            <p className="mt-3 font-body text-sm leading-7 text-[#41393F] md:text-base">
              {service.description}
            </p>

            <a
              href="#contactOur"
              className="mt-5 font-body font-bold text-[#EB6D2F] no-underline transition-colors duration-200 hover:text-[#EDAC1D]"
            >
              Learn More →
            </a>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default WhatWeDo;
