import { ChevronDown } from "lucide-react";
import { HeroSpotlight } from "@/components/animations/HeroSpotlight";
import { MaskedHeading } from "@/components/animations/MaskedHeading";
import { ScrollEffect } from "@/components/animations/ScrollEffect";
import { Stagger, StaggerItem } from "@/components/animations/Stagger";
import { TiltCard } from "@/components/animations/TiltCard";
import { TypingGreeting } from "@/components/animations/TypingGreeting";
import { Container } from "@/components/ui/Container";
import { MediaImage } from "@/components/ui/MediaImage";
import { SocialIconLink } from "@/components/ui/SocialLinks";
import { profile } from "@/data";
import { getContactLinks } from "@/lib/contact-links";

/** Tiny glowing dots that float slowly in the background. Decorative only. */
const particles = [
  { left: "8%", top: "24%", size: 4, delay: "-1s", duration: "9s" },
  { left: "22%", top: "72%", size: 3, delay: "-4s", duration: "11s" },
  { left: "44%", top: "16%", size: 3, delay: "-6s", duration: "8s" },
  { left: "58%", top: "80%", size: 4, delay: "-2s", duration: "12s" },
  { left: "74%", top: "12%", size: 3, delay: "-7s", duration: "10s" },
  { left: "92%", top: "58%", size: 4, delay: "-3s", duration: "9.5s" },
];

const corner = "absolute size-5 border-accent/70";

export function Hero() {
  const links = getContactLinks(profile);

  return (
    <section
      id="home"
      aria-labelledby="home-heading"
      className="relative isolate overflow-hidden bg-background/60 pb-28 pt-32 md:pb-36 md:pt-44"
    >
      <ScrollEffect
        preset="exit"
        y={[0, 140]}
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div
          aria-hidden="true"
          className="absolute -inset-[10%] animate-drift motion-reduce:animate-none"
          style={{
            background:
              "radial-gradient(55% 50% at 82% 8%, rgb(139 74 227 / 0.34), transparent 70%), radial-gradient(60% 60% at 4% 95%, var(--color-deep), transparent 70%)",
          }}
        />
      </ScrollEffect>

      {/* Grid that glides one cell at a time, faded out toward the edges. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden [mask-image:radial-gradient(ellipse_at_35%_30%,#000_8%,transparent_72%)]"
      >
        <div
          className="absolute -inset-14 animate-grid-slide motion-reduce:animate-none"
          style={{
            backgroundImage:
              "linear-gradient(rgb(194 164 244 / 0.09) 1px, transparent 1px), linear-gradient(90deg, rgb(194 164 244 / 0.09) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
          }}
        />
      </div>

      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        {particles.map((dot, index) => (
          <span
            key={index}
            className="absolute animate-float rounded-full bg-accent/70 shadow-[0_0_12px_2px_rgb(194_164_244/0.55)] motion-reduce:animate-none"
            style={{
              left: dot.left,
              top: dot.top,
              width: dot.size,
              height: dot.size,
              animationDelay: dot.delay,
              animationDuration: dot.duration,
            }}
          />
        ))}
      </div>

      <HeroSpotlight />

      <Container className="grid items-center gap-14 md:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)]">
        <ScrollEffect preset="exit" y={[0, 90]} opacity={[1, 0]} className="max-w-xl">
          <Stagger trigger="mount" delay={0.05}>
            <StaggerItem>
              <TypingGreeting />
            </StaggerItem>
          </Stagger>
          <MaskedHeading
            id="home-heading"
            text={profile.name.replace(" S.", "")}
            className="whitespace-nowrap text-[clamp(1.5rem,4.8vw,3.5rem)] font-bold leading-tight tracking-[-0.035em] text-ink"
          />
          <Stagger trigger="mount" stagger={0.1} delay={0.55}>
            <StaggerItem>
              <p className="mt-5 flex items-center font-serif text-3xl italic text-accent sm:text-4xl">
                {profile.title}
                <span
                  aria-hidden="true"
                  className="ml-2 inline-block h-7 w-0.5 animate-blink bg-accent motion-reduce:animate-none"
                />
              </p>
            </StaggerItem>
            <StaggerItem>
              <p className="mt-5 max-w-lg text-base leading-7 text-muted sm:text-lg sm:leading-8">
                I build software that works beyond the screen—combining responsive web platforms,
                cross-platform mobile apps, and practical AI integrations to solve real-world
                problems. I focus on making every experience useful, intuitive, and reliable.
              </p>
            </StaggerItem>
            <StaggerItem>
              <ul aria-label="Social links" className="mt-6 flex flex-wrap gap-2">
                {links.map((link) => (
                  <li key={link.href}>
                    <SocialIconLink link={link} />
                  </li>
                ))}
              </ul>
            </StaggerItem>
          </Stagger>
        </ScrollEffect>

        <ScrollEffect
          preset="exit"
          y={[0, 50]}
          scale={[1, 0.9]}
          opacity={[1, 0.25]}
          className="relative mx-auto w-full max-w-xs md:max-w-sm"
        >
          <Stagger trigger="mount" delay={0.4}>
            <StaggerItem>
              <TiltCard>
              <div className="relative animate-float motion-reduce:animate-none">
                <div aria-hidden="true" className="pointer-events-none absolute -inset-3">
                  <span className={`${corner} left-0 top-0 border-l border-t`} />
                  <span className={`${corner} right-0 top-0 border-r border-t`} />
                  <span className={`${corner} bottom-0 left-0 border-b border-l`} />
                  <span className={`${corner} bottom-0 right-0 border-b border-r`} />
                </div>
                <div className="relative overflow-hidden rounded-2xl bg-accent/20 p-px shadow-[0_0_48px_rgba(139,74,227,0.2)]">
                  <div className="relative aspect-[3/4] overflow-hidden rounded-[15px] bg-surface">
                    <MediaImage
                      image={profile.image}
                      placeholderLabel="Profile photo placeholder"
                      sizes="(min-width: 768px) 384px, 320px"
                      priority
                      objectFit="cover"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5"
                      style={{
                        background:
                          "linear-gradient(to top, rgb(17 10 29 / 0.82), rgb(17 10 29 / 0.24) 38%, transparent 100%)",
                      }}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-1/5 animate-scan motion-reduce:hidden motion-reduce:animate-none"
                      style={{
                        background:
                          "linear-gradient(to bottom, transparent, rgb(194 164 244 / 0.22), transparent)",
                      }}
                    />
                  </div>
                </div>
              </div>
              </TiltCard>
            </StaggerItem>
          </Stagger>
        </ScrollEffect>
      </Container>

      <a
        href="#about"
        aria-label="Scroll to the About section"
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 text-muted transition hover:text-accent md:block"
      >
        <ChevronDown aria-hidden="true" className="size-5 animate-bob motion-reduce:animate-none" />
      </a>
    </section>
  );
}
