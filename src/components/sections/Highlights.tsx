import { Counter } from "@/components/animations/Counter";
import { Stagger, StaggerItem } from "@/components/animations/Stagger";
import { Container } from "@/components/ui/Container";
import { highlights } from "@/data";
import { TechMarquee } from "./TechMarquee";

export function Highlights() {
  return (
    <section
      aria-label="Highlights"
      className="relative overflow-hidden border-y border-line bg-surface/80 pb-8 pt-14 md:pt-16"
    >
      <Container>
        <Stagger className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {highlights.map((item) => (
            <StaggerItem key={item.id} className="h-full">
              <div className="h-full px-3 py-2 sm:px-5 sm:py-3">
                <p className="bg-gradient-to-b from-ink to-accent bg-clip-text text-4xl font-semibold tracking-tight text-transparent sm:text-5xl">
                  <Counter value={item.value} decimals={item.decimals} suffix={item.suffix} />
                </p>
                <p className="mt-2 font-mono text-xs uppercase tracking-[0.14em] text-muted">
                  {item.label}
                </p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
      <div className="mt-12 space-y-3 border-t border-line pt-6">
        <TechMarquee />
      </div>
    </section>
  );
}
