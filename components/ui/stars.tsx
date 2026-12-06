// Night-sky star field for dark mode (hidden in light mode via `.stars` in globals.css).
// Three layers: small points, medium and large stars with a soft halo that twinkle.
// Seeded so server and client render the same shadows.

function field(n: number, seed: number, glow = 0) {
  let s = seed;
  const rand = () => (s = (s * 16807) % 2147483647) / 2147483647;
  return Array.from({ length: n }, () => {
    const x = Math.round(rand() * 1600);
    const y = Math.round(rand() * 900);
    const core = `${x}px ${y}px 0 0 rgb(237 243 240 / ${(0.45 + rand() * 0.55).toFixed(2)})`;
    return glow ? `${core}, ${x}px ${y}px ${glow * 4}px ${glow}px rgb(170 240 210 / 0.75)` : core;
  }).join(", ");
}

const layers = [
  { size: 1, shadow: field(70, 7) },
  { size: 2, shadow: field(18, 11, 2), animation: "twinkle 4s ease-in-out infinite alternate" },
  { size: 4, shadow: field(6, 23, 4), animation: "twinkle 6s ease-in-out -2s infinite alternate" },
];

export function Stars() {
  return (
    <div aria-hidden className="stars pointer-events-none absolute inset-0 -z-10">
      {layers.map(({ size, shadow, animation }) => (
        <span
          key={size}
          className="absolute top-0 left-0 rounded-full"
          style={{ width: size, height: size, boxShadow: shadow, animation }}
        />
      ))}
    </div>
  );
}
