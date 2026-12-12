import { CertificateViewer } from "@/components/ui/CertificateViewer";
import { Section } from "@/components/ui/Section";
import { certifications, eventCertificates } from "@/data";

export function Certifications() {
  return (
    <Section
      id="certifications"
      eyebrow="06 / Certificates"
      title="Certificates & *recognition*"
      description="Browse everything in one place: pick a group, then a certificate."
    >
      <CertificateViewer
        groups={[
          { id: "training", label: "Training & credentials", items: certifications },
          { id: "events", label: "Events & recognition", items: eventCertificates },
        ]}
      />
    </Section>
  );
}
