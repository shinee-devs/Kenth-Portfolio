import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { Certification } from "@/types/portfolio";

export function CertificateList({ items }: { items: Certification[] }) {
  return (
    <ul className="divide-y divide-line border-y border-line">
      {items.map((item) => (
        <li key={item.id}>
          <Link
            href={`/certifications/${item.id}`}
            className="group flex min-h-20 items-center justify-between gap-5 py-5 transition hover:text-accent"
          >
            <span className="min-w-0">
              <span className="block text-base font-medium text-ink transition group-hover:text-accent">
                {item.name}
              </span>
              <span className="mt-1 block text-sm text-muted">
                {[item.issuer, item.date].filter(Boolean).join(" · ")}
              </span>
            </span>
            <ArrowUpRight
              aria-hidden="true"
              className="size-4 shrink-0 text-accent transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </li>
      ))}
    </ul>
  );
}
