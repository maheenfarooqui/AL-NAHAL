
import { motion } from "framer-motion";
import honeybee from "../../assets/honebe2.png";

function HoneyAnim({ className = "" }) {
  return (
    <motion.div
      className={`pointer-events-none absolute left-0 top-[40px] z-10  ${className}`}
      initial={{ x: "-10%", opacity: 0 }}
    animate={{
  x: ["10%", "410%"],
  y: [0, -12, 3, -10, 0],
  rotate: [0, -8, 5, -5, 0],
  opacity: [0, 1, 1, 1],
}}
      transition={{
        duration: 3,
        repeat: Infinity,
        repeatDelay: 2,
        ease: "easeInOut",
        times: [0, 0.15, 0.85, 1],
      }}
    >
      <img
        src={honeybee}
        alt=""
        className="h-12 w-12 object-contain"
      />
    </motion.div>
  );
}

export default HoneyAnim;
