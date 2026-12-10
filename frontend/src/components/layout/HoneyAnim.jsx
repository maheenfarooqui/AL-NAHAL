import honeybee from "../../assets/honebe2.png";

// A bee flying across under a section heading.
function HoneyAnim({ className = "" }) {
  return (
    <span
      aria-hidden="true"
      className={`bee-anim bee-fly pointer-events-none absolute left-0 top-[40px] z-10 block ${className}`}
    >
      <img
        src={honeybee}
        alt=""
        width="28"
        height="48"
        className="h-12 w-12 object-contain"
      />
    </span>
  );
}

export default HoneyAnim;
