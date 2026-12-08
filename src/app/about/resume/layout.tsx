import { Metadata } from 'next';
import { resume } from './data/resume/resume';

const title = `Resume - ${resume.fullName}`;
const description = `${resume.title} with 13+ years of experience in TypeScript, React, Next.js, Node.js, C#/.NET, Python, AWS, Azure, GCP, Docker, Kubernetes, and Terraform. Full-stack development, microservices, CI/CD, cybersecurity platforms, and SOAR.`;
const url = `${resume.website}/about/resume`;

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    resume.fullName,
    resume.title,
    'resume',
    resume.location,
    ...resume.skills.flatMap((s) => s.items),
  ],
  openGraph: {
    title,
    description,
    type: 'profile',
    url,
    images: [
      {
        url: `${resume.website}/portrait.jpg`,
        width: 1128,
        height: 1128,
        alt: `${resume.fullName} - ${resume.title}`,
      },
    ],
  },
  twitter: {
    card: 'summary',
    title,
    description,
    images: [`${resume.website}/portrait.jpg`],
  },
  alternates: {
    canonical: url,
  },
};

export default function ResumeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
