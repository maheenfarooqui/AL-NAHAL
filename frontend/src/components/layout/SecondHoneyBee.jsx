import { motion } from "framer-motion";
import honeybee from "../../assets/honebe2.png";

function SecondHoneyBee({ className = "" }) {
  return (
    <motion.img
      src={honeybee}
      alt="Honeybee"
      animate={{
        x: [0, 15, 0, -15, 0],
        y: [0, -10, 0, 10, 0],
      }}
      transition={{
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className={`hidden lg:block absolute z-10 h-16 w-16 object-contain ${className}`}
    />
  );
}

export default SecondHoneyBee;