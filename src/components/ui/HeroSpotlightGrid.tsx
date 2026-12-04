/**
 * 21st.dev-style subtle ambient radial spotlight layered above the hairline dot matrix.
 */
export function HeroSpotlightGrid() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 -top-6 h-[460px] overflow-hidden">
      <div className="bg-dot-matrix absolute inset-0" />
      <div
        className="absolute left-1/2 top-0 h-[340px] w-[760px] -translate-x-1/2 rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(ellipse at 50% 25%, rgba(45, 212, 191, 0.12), rgba(255, 255, 255, 0.03) 45%, transparent 72%)',
        }}
      />
    </div>
  );
}
