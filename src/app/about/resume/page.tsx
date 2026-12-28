import { Suspense, type ReactNode } from 'react';
import { HtmlTitle } from '@/app/components/html-title';
import { TextLink } from '@/app/components/text-link';
import { PageTitle } from '@/app/components/typography';
import { resume } from './data/resume/resume';
import { IExperienceEntry } from './models/resume';
import ExportPdfControls from './components/export-pdf-controls';
import {
  engagementSuffix,
  formatDate,
  RESUME_LABELS,
} from './resume-presentation';

const featuredRoles = resume.experience.filter(e => !e.condensed);
const condensedRoles = resume.experience.filter(e => e.condensed);

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: resume.fullName,
  jobTitle: resume.title,
  description: resume.professionalSummary,
  url: resume.website,
  image: `${resume.website}/portrait.jpg`,
  sameAs: [resume.linkedIn, resume.github],
  address: {
    '@type': 'PostalAddress',
    addressRegion: resume.location,
    addressCountry: 'US',
  },
  alumniOf: resume.education.map((edu) => ({
    '@type': 'CollegeOrUniversity',
    name: edu.school,
  })),
  knowsAbout: Array.from(
    new Set([
      ...resume.skills.flatMap((s) => s.items),
      'Software Architecture',
      'System Design',
    ])
  ),
};

export default function ResumePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <article
        className="min-h-screen pt-5 pb-8 print:px-6 text-foreground"
        itemScope
        itemType="https://schema.org/Person">
        <HtmlTitle title={`Resume - ${resume.fullName}`} />

        <header className="mb-6 print:mb-4 pb-4">
          <PageTitle itemProp="name">{resume.fullName}</PageTitle>
          <p className="text-lg font-semibold mt-1 text-foreground">
            {resume.title}
          </p>
          <p
            className="text-sm mt-1 text-muted"
            itemProp="address">
            {resume.location}
          </p>
          <nav className="mt-3 text-sm text-foreground leading-relaxed" aria-label="Contact information">
            <p>
              {RESUME_LABELS.email}: <TextLink href={`mailto:${resume.publicEmailAddress}`}>{resume.publicEmailAddress}</TextLink> | {RESUME_LABELS.linkedIn}:{' '}
              <TextLink href={resume.linkedIn}>linkedin.com/in/jacobheater</TextLink> | {RESUME_LABELS.website}:{' '}
              <TextLink href={resume.website}>jacobheater.com</TextLink> | {RESUME_LABELS.github}:{' '}
              <TextLink href={resume.github}>github.com/jacobheater</TextLink>
            </p>
          </nav>
        </header>

        <section className="mb-6 print:mb-4" aria-labelledby="summary-heading">
          <SectionHeading id="summary-heading">{RESUME_LABELS.summary}</SectionHeading>
          <p
            className="text-sm leading-relaxed text-foreground"
            itemProp="description">
            {resume.professionalSummary}
          </p>
        </section>

        <section className="mb-6 print:mb-4" aria-labelledby="skills-heading">
          <SectionHeading id="skills-heading">{RESUME_LABELS.technicalSkills}</SectionHeading>
          <div className="space-y-2 text-sm text-foreground">
            {resume.skills.map((skill, idx) => (
              <p key={idx}>
                <span className="font-semibold" itemProp="knowsAbout">
                  {skill.heading}:
                </span>{' '}
                {skill.items.join(', ')}
              </p>
            ))}
          </div>
        </section>

        <section
          className="mb-6 print:mb-4"
          aria-labelledby="experience-heading">
          <SectionHeading id="experience-heading">{RESUME_LABELS.professionalExperience}</SectionHeading>
          <div className="flex flex-col gap-4 print:gap-3">
            {featuredRoles.map((entry, idx) => (
              <FullRoleEntry
                key={idx}
                entry={entry}
                isLast={idx === featuredRoles.length - 1}
              />
            ))}
          </div>
        </section>

        {condensedRoles.length > 0 && (
          <section
            className="mb-6 print:mb-4"
            aria-labelledby="earlier-experience-heading">
            <SectionHeading id="earlier-experience-heading">{RESUME_LABELS.earlierExperience}</SectionHeading>
            <div className="flex flex-col gap-2 print:gap-1">
              {condensedRoles.map((entry, idx) => (
                <CondensedRoleEntry key={idx} entry={entry} />
              ))}
            </div>
          </section>
        )}

        <section aria-labelledby="education-heading">
          <SectionHeading id="education-heading">{RESUME_LABELS.education}</SectionHeading>
          <div className="flex flex-col gap-3 print:gap-2 text-sm">
            {resume.education.map((edu, idx) => (
              <div
                key={idx}
                className="flex flex-col sm:flex-row sm:justify-between sm:items-start pb-2"
                itemScope
                itemType="https://schema.org/EducationalOccupationalCredential">
                <div>
                  <h3
                    className="font-semibold text-foreground"
                    itemProp="credentialCategory">
                    {edu.degree}
                  </h3>
                  {edu.fieldOfStudy && (
                    <p className="text-sm text-foreground">{edu.fieldOfStudy}</p>
                  )}
                  <p className="text-sm text-muted">{edu.school}</p>
                  {edu.honors && (
                    <p className="text-xs font-medium text-foreground">
                      {edu.honors}
                    </p>
                  )}
                </div>
                <span className="text-xs text-muted sm:text-right mt-1 sm:mt-0">
                  {formatDate(edu.startDate)} – {formatDate(edu.endDate)}
                </span>
              </div>
            ))}
          </div>
        </section>
      </article>

      {/* Only the export controls read search params, so only they skip prerendering. */}
      <Suspense>
        <ExportPdfControls />
      </Suspense>

      <div className="text-center text-sm text-muted mt-6 mb-8">
          This resume was built with Next.js and styled with Tailwind
      </div>
    </>
  );
}

function SectionHeading({
  children,
  id,
}: {
  children: ReactNode;
  id: string;
}) {
  return (
    <h2
      id={id}
      className="text-lg sm:text-xl font-bold mb-3 pb-1 border-b border-border-strong text-foreground uppercase tracking-normal print:mb-2">
      {children}
    </h2>
  );
}

function FullRoleEntry({
  entry,
  isLast,
}: {
  entry: IExperienceEntry;
  isLast: boolean;
}) {
  return (
    <article
      className={isLast ? 'pb-3' : 'pb-3 border-b border-border-strong'}
      itemScope
      itemType="https://schema.org/OrganizationRole">
      <header className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-1">
        <div>
          <h3
            className="font-bold text-base text-foreground"
            itemProp="roleName">
            {entry.title}{entry.promoted && (
              <span className="text-xs font-medium text-muted ml-2">{`(${RESUME_LABELS.promoted})`}</span>
            )}
          </h3>
          <p className="text-sm text-muted">{entry.company}{engagementSuffix(entry)}</p>
        </div>
        <time className="text-xs text-muted whitespace-nowrap mt-1 sm:mt-0">
          {formatDate(entry.startDate)} – {formatDate(entry.endDate)}
        </time>
      </header>
      {entry.keyPoints.length > 0 && (
        <ul className="list-disc ml-5 text-sm mt-2 space-y-1 text-foreground print:mt-1 print:space-y-0.5">
          {entry.keyPoints.map((point, idx) => (
            <li key={idx}>{point}</li>
          ))}
        </ul>
      )}
    </article>
  );
}

function CondensedRoleEntry({ entry }: { entry: IExperienceEntry }) {
  return (
    <article
      className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline text-sm"
      itemScope
      itemType="https://schema.org/OrganizationRole">
      <p>
        <span className="font-semibold text-foreground" itemProp="roleName">{entry.title}{entry.promoted && <span className="text-xs font-medium text-muted ml-2">{`(${RESUME_LABELS.promoted})`}</span>}</span>
        <span className="text-muted"> — {entry.company}{engagementSuffix(entry)}</span>
      </p>
      <time className="text-xs text-muted whitespace-nowrap">
        {formatDate(entry.startDate)} – {formatDate(entry.endDate)}
      </time>
    </article>
  );
}
