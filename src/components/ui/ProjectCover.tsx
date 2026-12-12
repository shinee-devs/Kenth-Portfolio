/** Gradient cover with an oversized index number. Used when a project has no screenshots. */
export function ProjectCover({ index }: { index: number }) {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 overflow-hidden bg-gradient-to-br from-deep/70 via-surface to-background"
    >
      <div
        className="absolute -right-10 -top-10 size-56 rounded-full"
        style={{
          background:
            "radial-gradient(closest-side, rgb(139 74 227 / 0.35), transparent)",
        }}
      />
      <span className="absolute bottom-0 left-5 select-none bg-gradient-to-b from-accent/60 to-transparent bg-clip-text text-[8rem] font-semibold leading-none tracking-tighter text-transparent">
        {String(index + 1).padStart(2, "0")}
      </span>
    </div>
  );
}
