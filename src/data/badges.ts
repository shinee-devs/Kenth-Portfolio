import type { Badge } from "@/types/portfolio";

/**
 * Digital badges. Save the badge image in public/images/badges/ and add an entry.
 * Optional: level, date, verifyUrl (the badge's public verification link).
 */
export const badges: Badge[] = [
  {
    id: "aws-academy-cloud-foundations",
    name: "Cloud Foundations",
    issuer: "AWS Academy",
    level: "Trained",
    verifyUrl: "https://www.credly.com/go/7IYa6VSa",
    image: {
      src: "/images/badges/aws-academy-cloud-foundations.png",
      alt: "AWS Academy Cloud Foundations badge, Trained level",
    },
  },
];
