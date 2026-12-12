import type { Certification } from "@/types/portfolio";

/**
 * To show a certificate in the gallery, put the image in public/images/certificates/
 * and add it to the entry, for example:
 *   image: { src: "/images/certificates/oracle-java.jpg", alt: "Oracle Java Fundamentals certificate" }
 * Optional per entry: credentialId, credentialUrl, document (a PDF in public/documents/).
 */
export const certifications: Certification[] = [
  {
    id: "aws-academy-cloud-foundations",
    name: "AWS Academy Graduate - Cloud Foundations - Training Badge",
    issuer: "AWS Academy",
    date: "December 11, 2026",
    credentialUrl: "https://www.credly.com/go/7IYa6VSa",
    document: {
      href: "/documents/aws-academy-cloud-foundations.pdf",
      label: "View certificate (PDF)",
    },
    image: {
      src: "/images/certificates/aws-academy-cloud-foundations.png",
      alt: "AWS Academy Graduate Cloud Foundations certificate",
      objectFit: "contain",
    },
  },
  {
    id: "intro-to-sap-s4hana-global-bike",
    name: "Intro to SAP S/4HANA using Global Bike – Part II",
    issuer: "SAP University Alliances · STI College",
    date: "July 28 to December 12, 2025",
    image: {
      src: "/images/certificates/intro-to-sap-s4hana-global-bike.png",
      alt: "Certificate of Participation for Intro to SAP S/4HANA using Global Bike – Part II",
      objectFit: "contain",
    },
  },
  {
    id: "ai-ready-asean-hour-of-code",
    name: "AI Ready ASEAN: Hour of Code",
    issuer: "ASEAN Foundation · Limitless Lab",
    date: "2025",
    image: {
      src: "/images/certificates/ai-ready-asean-hour-of-code.png",
      alt: "AI Ready ASEAN Hour of Code certificate awarded to Kenth Russel Balajadia",
      objectFit: "contain",
    },
  },
  {
    id: "oracle-java-fundamentals",
    name: "Java Programming Language Fundamentals",
    issuer: "Oracle",
    date: "June 19, 2024",
    image: {
      src: "/images/certificates/oracle-java-fundamentals.png",
      alt: "Oracle Academy Award of Course Completion for Java Fundamentals",
      objectFit: "contain",
    },
  },
];
