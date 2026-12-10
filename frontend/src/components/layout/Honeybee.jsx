import honeybee from "../../assets/honeybeee.webp";

// A bee circling around a point (desktop only).
function Honeybee({ className = "" }) {
  return (
    <div
      aria-hidden="true"
      className={`bee-anim pointer-events-none absolute z-10 hidden h-40 w-40 animate-[spin_8s_linear_infinite_reverse] lg:block ${className}`}
    >
      <img
        src={honeybee}
        alt=""
        width="64"
        height="55"
        className="absolute left-1/2 top-0 h-16 w-16 -translate-x-1/2 object-contain"
      />
    </div>
  );
}

export default Honeybee;
