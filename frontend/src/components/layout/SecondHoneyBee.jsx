import honeybee from "../../assets/honebe2.png";

// A bee hovering in place (desktop only).
function SecondHoneyBee({ className = "" }) {
  return (
    <img
      src={honeybee}
      alt=""
      aria-hidden="true"
      width="37"
      height="64"
      className={`bee-anim bee-hover pointer-events-none absolute z-10 hidden h-16 w-16 object-contain lg:block ${className}`}
    />
  );
}

export default SecondHoneyBee;
