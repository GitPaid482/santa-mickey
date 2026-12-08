// A light dusting. Small, faint flakes so they never fight the headline.
// `phone: false` flakes only show from sm up, so narrow screens stay calm.
const flakes = [
  { left: 4, size: 5, opacity: 0.5, duration: 18, delay: -2, phone: true },
  { left: 11, size: 3, opacity: 0.4, duration: 24, delay: -9, phone: false },
  { left: 19, size: 6, opacity: 0.55, duration: 20, delay: -5, phone: true },
  { left: 27, size: 4, opacity: 0.4, duration: 27, delay: -14, phone: false },
  { left: 36, size: 5, opacity: 0.5, duration: 19, delay: -11, phone: true },
  { left: 44, size: 3, opacity: 0.4, duration: 25, delay: -3, phone: false },
  { left: 52, size: 5, opacity: 0.5, duration: 21, delay: -8, phone: true },
  { left: 61, size: 6, opacity: 0.55, duration: 26, delay: -16, phone: false },
  { left: 69, size: 4, opacity: 0.45, duration: 18, delay: -6, phone: true },
  { left: 77, size: 5, opacity: 0.5, duration: 23, delay: -12, phone: false },
  { left: 85, size: 3, opacity: 0.4, duration: 28, delay: -1, phone: true },
  { left: 93, size: 5, opacity: 0.5, duration: 20, delay: -10, phone: false },
];

// The flakes fall 110vh (set in globals.css), so the layer is never taller than that,
// and the mask melts them away before they reach the bottom edge instead of popping out.
// Reduced motion hides every flake through the `.snowflake` rule in globals.css.
export function Snowfall() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 h-full max-h-[110vh] overflow-hidden [mask-image:linear-gradient(to_bottom,#000_70%,transparent_96%)]"
    >
      {flakes.map((flake) => (
        <span
          key={flake.left}
          className={flake.phone ? "snowflake" : "snowflake hidden sm:block"}
          style={{
            left: `${flake.left}%`,
            width: flake.size,
            height: flake.size,
            opacity: flake.opacity,
            animationDuration: `${flake.duration}s`,
            animationDelay: `${flake.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
