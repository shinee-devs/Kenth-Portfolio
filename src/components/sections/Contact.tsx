import { Download, Mail } from "lucide-react";
import { Stagger, StaggerItem } from "@/components/animations/Stagger";
import { Button } from "@/components/ui/Button";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { Section } from "@/components/ui/Section";
import { SocialIconLink } from "@/components/ui/SocialLinks";
import { profile } from "@/data";
import { getContactLinks } from "@/lib/contact-links";

export function Contact() {
  const socials = getContactLinks(profile).filter(
    (link) => link.platform !== "email",
  );

  return (
    <Section id="contact" eyebrow="09 / Contact" tone="alt" title="Want to *collaborate*? Get in touch with me here!">
      <Stagger className="space-y-6">
        <StaggerItem className="glow-card hud flex flex-col gap-6 rounded-2xl border border-line bg-card/50 p-6 shadow-card sm:p-8 md:flex-row md:items-center md:justify-between">
          <div className="min-w-0">
            <p className="text-sm text-muted">Email me</p>
            <a
              href={`mailto:${profile.email}`}
              className="mt-1 block break-all text-2xl font-semibold tracking-tight text-ink transition hover:text-accent sm:text-3xl"
            >
              {profile.email}
            </a>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button
              href={`mailto:${profile.email}`}
              icon={<Mail aria-hidden="true" className="size-4" />}
            >
              Send a message
            </Button>
            <CopyEmailButton email={profile.email} />
            {profile.resume ? (
              <Button
                href={profile.resume.href}
                download
                variant="secondary"
                icon={<Download aria-hidden="true" className="size-4" />}
              >
                {profile.resume.label}
              </Button>
            ) : null}
          </div>
        </StaggerItem>
        <ul aria-label="Social links" className="flex flex-wrap gap-3">
          {socials.map((link) => (
            <StaggerItem as="li" key={link.href}>
              <SocialIconLink link={link} className="size-12 rounded-md" />
            </StaggerItem>
          ))}
        </ul>
      </Stagger>
    </Section>
  );
}
