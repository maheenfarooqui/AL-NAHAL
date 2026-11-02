
import { motion } from "framer-motion";
import honeybee from "../../assets/honeybeee.png";

function Honeybee({ className = "" }) {
  return (
    <motion.div
      className={`hidden lg:block absolute z-10 h-40 w-40 ${className}`}
      animate={{ rotate: -360 }}
      transition={{
        duration: 8,
        repeat: Infinity,
        ease: "linear",
      }}
    >
      <motion.img
        src={honeybee}
        alt="Honeybee"
        className="absolute left-1/2 top-0 h-16 w-16 -translate-x-1/2 object-contain"
      />
    </motion.div>
  );
}

export default Honeybee;
