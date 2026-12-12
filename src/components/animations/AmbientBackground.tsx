/**
 * Two huge, soft violet glows that drift slowly behind the whole page.
 * Pure CSS transforms, so they cost almost nothing, and they stop for reduced motion.
 */
export function AmbientBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div
        className="absolute -left-1/4 -top-1/4 size-[70vmax] animate-drift rounded-full motion-reduce:animate-none"
        style={{ background: "radial-gradient(closest-side, rgb(74 29 120 / 0.55), transparent)" }}
      />
      <div
        className="absolute -bottom-1/4 -right-1/4 size-[60vmax] animate-drift rounded-full motion-reduce:animate-none"
        style={{
          background: "radial-gradient(closest-side, rgb(139 74 227 / 0.2), transparent)",
          animationDelay: "-13s",
          animationDuration: "34s",
        }}
      />
    </div>
  );
}
