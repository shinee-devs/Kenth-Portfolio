import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Suspense, type ReactNode } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  Award,
  BadgeCheck,
  FileText,
  GraduationCap,
  BriefcaseBusiness,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { MediaImage } from "@/components/ui/MediaImage";
import { PhotoCarousel } from "@/components/ui/PhotoCarousel";
import { ExperienceHighlights } from "@/components/ui/ExperienceHighlights";
import { EducationHighlights } from "@/components/ui/EducationHighlights";
import { Tag } from "@/components/ui/Tag";
import {
  certifications,
  education,
  eventCertificates,
  experience,
  projects,
} from "@/data";
import type {
  Certification,
  Education,
  Experience,
  Project,
} from "@/types/portfolio";

type DetailEntry =
  | { section: "projects"; item: Project }
  | { section: "experience"; item: Experience }
  | { section: "education"; item: Education }
  | { section: "certifications"; item: Certification };

const sectionInfo = {
  projects: { title: "Project overview", back: "projects" },
  experience: { title: "Experience", back: "experience" },
  education: { title: "Education", back: "education" },
  certifications: { title: "Certificate", back: "certifications" },
} as const;

const allCertificates = [...certifications, ...eventCertificates];

function findDetail(section: string, id: string): DetailEntry | undefined {
  switch (section) {
    case "projects": {
      const item = projects.find((entry) => entry.id === id);
      return item ? { section, item } : undefined;
    }
    case "experience": {
      const item = experience.find((entry) => entry.id === id);
      return item ? { section, item } : undefined;
    }
    case "education": {
      const item = education.find((entry) => entry.id === id);
      return item ? { section, item } : undefined;
    }
    case "certifications": {
      const item = allCertificates.find((entry) => entry.id === id);
      return item ? { section, item } : undefined;
    }
    default:
      return undefined;
  }
}

function getDetailTitle(detail: DetailEntry) {
  switch (detail.section) {
    case "projects":
      return detail.item.title;
    case "experience":
      return detail.item.position;
    case "education":
      return detail.item.qualification;
    case "certifications":
      return detail.item.name;
  }
}

export function generateStaticParams() {
  return [
    ...projects.map(({ id }) => ({ section: "projects", id })),
    ...experience.map(({ id }) => ({ section: "experience", id })),
    ...education.map(({ id }) => ({ section: "education", id })),
    ...allCertificates.map(({ id }) => ({ section: "certifications", id })),
  ];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ section: string; id: string }>;
}): Promise<Metadata> {
  const { section, id } = await params;
  const detail = findDetail(section, id);
  return detail ? { title: getDetailTitle(detail) } : {};
}

export default function PortfolioDetailPage({
  params,
}: {
  params: Promise<{ section: string; id: string }>;
}) {
  return (
    <Suspense fallback={<DetailLoading />}>
      <PortfolioDetail params={params} />
    </Suspense>
  );
}

async function PortfolioDetail({
  params,
}: {
  params: Promise<{ section: string; id: string }>;
}) {
  const { section, id } = await params;
  const detail = findDetail(section, id);
  if (!detail) notFound();

  const info = sectionInfo[detail.section];
  const title =
    detail.section === "projects"
      ? detail.item.title
      : detail.section === "experience"
        ? detail.item.position
        : detail.section === "education"
          ? detail.item.qualification
          : detail.item.name;
  const subtitle =
    detail.section === "projects"
      ? [detail.item.period, detail.item.status].filter(Boolean).join(" · ")
      : detail.section === "experience"
        ? [detail.item.organization, detail.item.period].filter(Boolean).join(" · ")
        : detail.section === "education"
          ? [detail.item.institution, detail.item.period].filter(Boolean).join(" · ")
          : [detail.item.issuer, detail.item.date].filter(Boolean).join(" · ");

  return (
    <section className="relative min-h-[70vh] overflow-hidden pb-24 pt-32 md:pt-40">
      <Container className="max-w-4xl">
        <Link
          href={`/#${info.back}`}
          className="inline-flex min-h-11 items-center gap-2 text-sm text-muted transition hover:text-accent"
        >
          <ArrowLeft aria-hidden="true" className="size-4" />
          Back to {info.back}
        </Link>
        <div className="mt-12 border-l border-accent/50 pl-5 sm:pl-8">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
            {info.title}
          </p>
          <h1 className="font-display mt-4 text-4xl font-semibold leading-tight tracking-tight text-ink sm:text-5xl">
            {title}
          </h1>
          {subtitle ? <p className="mt-4 text-muted">{subtitle}</p> : null}
          {detail.section === "projects" && detail.item.summary ? (
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted">
              {detail.item.summary}
            </p>
          ) : null}
        </div>

        <div className="mt-12 space-y-10">
          {detail.section === "projects" ? <ProjectDetails item={detail.item} /> : null}
          {detail.section === "experience" ? <ExperienceDetails item={detail.item} /> : null}
          {detail.section === "education" ? <EducationDetails item={detail.item} /> : null}
          {detail.section === "certifications" ? (
            <CertificationDetails item={detail.item} />
          ) : null}
        </div>
      </Container>
    </section>
  );
}

function DetailLoading() {
  return (
    <section className="relative min-h-[70vh] overflow-hidden pb-24 pt-32 md:pt-40">
      <Container className="max-w-4xl">
        <p
          role="status"
          className="font-mono text-xs uppercase tracking-[0.2em] text-muted"
        >
          Loading portfolio details
        </p>
      </Container>
    </section>
  );
}

function ProjectDetails({ item }: { item: Project }) {
  return (
    <>
      {item.gallery?.length ? (
        <DetailBlock title="Project gallery">
          <PhotoCarousel
            photos={[
              ...(item.thumbnail
                ? [
                    {
                      id: `${item.id}-thumbnail`,
                      title: "Project thumbnail",
                      image: item.thumbnail,
                    },
                  ]
                : []),
              ...item.gallery,
            ]}
            label={`${item.title} project gallery`}
            itemLabel="screenshot"
            captionPosition="below"
            unoptimized
          />
        </DetailBlock>
      ) : item.thumbnail ? (
        <div className="relative aspect-[16/9] overflow-hidden rounded-xl border border-line bg-surface">
          <MediaImage
            image={item.thumbnail}
            placeholderLabel="Project thumbnail"
            sizes="(min-width: 896px) 896px, 100vw"
            objectFit={item.thumbnail.objectFit}
          />
        </div>
      ) : null}
      <DetailBlock title="Overview">
        <p className="leading-relaxed text-muted">{item.description}</p>
      </DetailBlock>
      {item.technologies?.length ? (
        <DetailBlock title="Technology stack">
          <ul className="flex flex-wrap gap-2">
            {item.technologies.map((technology) => (
              <li key={technology}>
                <Tag>{technology}</Tag>
              </li>
            ))}
          </ul>
        </DetailBlock>
      ) : null}
      <div className="flex flex-wrap gap-5">
        {item.liveUrl ? (
          <ExternalLink href={item.liveUrl} className="inline-flex min-h-11 items-center gap-2 text-accent hover:text-ink">
            Live project <ArrowUpRight aria-hidden="true" className="size-4" />
          </ExternalLink>
        ) : null}
        {item.detailsUrl ? (
          item.detailsUrl.startsWith("/") ? (
            <Link href={item.detailsUrl} className="inline-flex min-h-11 items-center gap-2 text-accent hover:text-ink">
              Additional details <ArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
          ) : (
            <ExternalLink href={item.detailsUrl} className="inline-flex min-h-11 items-center gap-2 text-accent hover:text-ink">
              Additional details <ArrowUpRight aria-hidden="true" className="size-4" />
            </ExternalLink>
          )
        ) : null}
      </div>
    </>
  );
}

function ExperienceDetails({ item }: { item: Experience }) {
  return (
    <>
      {item.id === "media-team-vice-president" ? <ExperienceHighlights /> : null}
      <DetailBlock title="Responsibilities" icon={<BriefcaseBusiness aria-hidden="true" className="size-4" />}>
        <ul className="list-disc space-y-2 pl-5 leading-relaxed text-muted marker:text-accent">
          {item.responsibilities.map((responsibility) => (
            <li key={responsibility}>{responsibility}</li>
          ))}
        </ul>
      </DetailBlock>
      {item.contributions?.length ? (
        <DetailBlock title="Technical contributions">
          <ul className="list-disc space-y-2 pl-5 leading-relaxed text-muted marker:text-accent">
            {item.contributions.map((contribution) => (
              <li key={contribution}>{contribution}</li>
            ))}
          </ul>
        </DetailBlock>
      ) : null}
      {item.technologies?.length ? (
        <DetailBlock title="Tools and technologies">
          <ul className="flex flex-wrap gap-2">
            {item.technologies.map((technology) => (
              <li key={technology}>
                <Tag>{technology}</Tag>
              </li>
            ))}
          </ul>
        </DetailBlock>
      ) : null}
    </>
  );
}

function EducationDetails({ item }: { item: Education }) {
  return (
    <>
      <EducationHighlights />
      {item.semesterResults?.length || item.cumulativeGwa || item.details.length ? (
        <DetailBlock title="Academic performance" icon={<GraduationCap aria-hidden="true" className="size-4" />}>
          {item.cumulativeGwa ? (
            <div className="glow-card mb-4 flex items-center justify-between overflow-hidden rounded-xl border border-accent/50 bg-gradient-to-r from-primary/25 via-primary/10 to-accent/10 p-5 shadow-[0_12px_36px_-24px_rgb(194_164_244/0.8)] transition duration-300 hover:-translate-y-0.5 hover:border-accent hover:shadow-glow motion-reduce:transform-none sm:p-6">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">Cumulative GWA</p>
                <p className="mt-1 text-sm text-muted">Overall academic standing</p>
              </div>
              <p className="font-display text-5xl font-semibold leading-none tracking-tight text-ink sm:text-6xl">{item.cumulativeGwa}</p>
            </div>
          ) : null}
          {item.semesterResults?.length ? (
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {item.semesterResults.map(({ year, semester, gwa }) => (
                <li key={`${year}-${semester}`} className="glow-card rounded-xl border border-line bg-white/[0.025] p-4 transition duration-300 hover:-translate-y-0.5 hover:border-accent/60 hover:bg-primary/10 hover:shadow-lift motion-reduce:transform-none">
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-accent">{year}</p>
                  <p className="mt-1 text-xs text-muted">{semester}</p>
                  <p className="mt-3 font-display text-3xl font-semibold leading-none tracking-tight text-ink">{gwa}</p>
                  <p className="mt-1 text-xs text-muted">GWA</p>
                </li>
              ))}
            </ul>
          ) : null}
          {item.details.length ? (
            <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-muted marker:text-accent">
              {item.details.map((detail) => <li key={detail}>{detail}</li>)}
            </ul>
          ) : null}
        </DetailBlock>
      ) : null}
      {item.distinctions?.length ? (
        <DetailBlock title="Distinctions" icon={<Award aria-hidden="true" className="size-4" />}>
          <ul className="space-y-2 leading-relaxed text-muted">
            {item.distinctions.map((distinction) => (
              <li key={distinction}>{distinction}</li>
            ))}
          </ul>
        </DetailBlock>
      ) : null}
    </>
  );
}

function CertificationDetails({ item }: { item: Certification }) {
  return (
    <>
      {item.image ? (
        <div className="relative aspect-[1.414/1] overflow-hidden rounded-xl border border-line bg-surface">
          <MediaImage
            image={item.image}
            placeholderLabel="Certificate image"
            sizes="(min-width: 896px) 896px, 100vw"
            objectFit="contain"
          />
        </div>
      ) : null}
      {item.credentialId ? (
        <DetailBlock title="Credential ID">
          <p className="font-mono text-sm text-muted">{item.credentialId}</p>
        </DetailBlock>
      ) : null}
      <div className="flex flex-wrap gap-5">
        {item.credentialUrl ? (
          <ExternalLink href={item.credentialUrl} className="inline-flex min-h-11 items-center gap-2 text-accent hover:text-ink">
            <BadgeCheck aria-hidden="true" className="size-4" />
            Verify credential
          </ExternalLink>
        ) : null}
        {item.document ? (
          <ExternalLink href={item.document.href} className="inline-flex min-h-11 items-center gap-2 text-accent hover:text-ink">
            <FileText aria-hidden="true" className="size-4" />
            {item.document.label}
          </ExternalLink>
        ) : null}
      </div>
    </>
  );
}

function DetailBlock({
  title,
  icon,
  children,
}: {
  title: string;
  icon?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="border-t border-line pt-5">
      <h2 className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-accent">
        {icon}
        {title}
      </h2>
      {children}
    </section>
  );
}
