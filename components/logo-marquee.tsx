const brands = [
  "Daikin",
  "Panasonic",
  "Mitsubishi",
  "Sharp",
  "Samsung",
  "Midea",
  "York",
  "Acson",
  "Carrier",
  "LG",
  "Hisense",
  "Toshiba",
];

/**
 * Text-only brand strip. We deliberately avoid third-party logos (licensing)
 * and instead present the brands as a quiet typographic trust signal.
 */
export function LogoMarquee() {
  return (
    <section aria-labelledby="brands-heading" className="border-b border-border bg-white py-8">
      <div className="container-page">
        <p
          id="brands-heading"
          className="text-center text-[11px] font-bold uppercase tracking-[0.18em] text-ink-400"
        >
          We service all major air-cond brands
        </p>
      </div>
      <div className="relative mt-5 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="flex w-max animate-marquee items-center gap-12 motion-reduce:animate-none">
          {[...brands, ...brands].map((brand, index) => (
            <span
              key={`${brand}-${index}`}
              className="whitespace-nowrap font-display text-lg font-bold tracking-tight text-ink-300 transition-colors hover:text-ink-500"
            >
              {brand}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
