import { Metadata } from 'next';
import { HtmlTitle } from './components/html-title';
import Image from 'next/image';
import Link from 'next/link';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import { ButtonLink } from './components/button';
import { resume } from './about/resume/data/resume/resume';

export const metadata: Metadata = {
  title: 'Jacob Heater - Principal Software Engineer',
  description:
    'Principal Software Engineer with 13+ years of experience in full-stack development, system architecture, and team leadership. Expert in TypeScript, React, Next.js, Node.js, C#/.NET, Python, AWS, GCP, and Kubernetes. Believer in Jesus Christ who writes on Christian theology and apologetics.',
  keywords: [
    'Jacob Heater',
    'Principal Software Engineer',
    'Full Stack Developer',
    'Software Architecture',
    'Team Leadership',
    'React',
    'Node.js',
    'TypeScript',
    'Next.js',
    'C#',
    '.NET',
    'Python',
    'AWS',
    'GCP',
    'Kubernetes',
    'Docker',
    'System Design',
    'Washington DC Metro Area',
    'Remote Work',
    'Christian',
    'Christian Apologetics',
    'Theology',
  ],
  openGraph: {
    title: 'Jacob Heater - Principal Software Engineer',
    description:
      'Principal Software Engineer with 13+ years of experience in full-stack development, system architecture, and team leadership.',
    type: 'website',
    url: 'https://jacobheater.com/',
    images: [
      {
        url: 'https://jacobheater.com/portrait.jpg',
        width: 1128,
        height: 1128,
        alt: 'Jacob Heater - Principal Software Engineer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Jacob Heater - Principal Software Engineer',
    description:
      'Principal Software Engineer with 13+ years of experience in full-stack development, system architecture, and team leadership.',
    images: ['https://jacobheater.com/portrait.jpg'],
  },
  alternates: {
    canonical: 'https://jacobheater.com/',
  },
};

export default function Home() {
  return (
    <section className="pt-5 pb-12 text-[var(--foreground)]">
      <HtmlTitle title="Jacob Heater - Principal Software Engineer" />
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
          Jacob Heater
        </h1>
        <p className="mt-3 max-w-xl mx-auto text-lg text-muted sm:mt-4 sm:text-xl">
          Passionate, Driven, Results-Oriented Principal Software Engineer
        </p>
        <p className="mt-2 text-base text-muted sm:text-lg">
          Believer in Jesus Christ
        </p>
      </div>

      <div className="flex justify-center items-center mb-12">
        <Image
          src="/portrait.jpg"
          alt="Jacob Heater - Principal Software Engineer"
          width={300}
          height={300}
          className="rounded-full w-75 h-auto object-cover ring-1 ring-border"
          priority
        />
      </div>

      <div className="prose prose-lg max-w-none">
        <p className="lead">
          I&apos;m a highly skilled, full stack software engineering leader with
          extensive experience in systems design, software architecture, and
          team leadership. With over a decade of industry experience across
          cybersecurity, healthcare, geospatial, legal tech, and government sectors, I bring technical
          expertise and leadership skills to every project.
        </p>

        <p>
          I&apos;m a Christian, and my faith in Jesus Christ is pivotal to who
          I am and how I live. I write about my faith, and{' '}
          <Link
            href="/blog/theology/apologetics"
            className="text-[var(--primary)] hover:text-[var(--secondary)]">
            my defense of it
          </Link>
          , on{' '}
          <Link
            href="/blog"
            className="text-[var(--primary)] hover:text-[var(--secondary)]">
            my blog
          </Link>
          . I invite you to read it.
        </p>

        <h2 className="text-2xl font-bold mt-8 mb-4">Technical Expertise</h2>
        <p>
          My technical foundation spans multiple domains with particular
          strength in
          <strong>
            {' '}
            JavaScript ecosystems
          </strong>{' '}
          (React, Angular, Node.js),
          <strong>
            {' '}
            .NET development
          </strong>{' '}
          (C#, ASP.NET), and
          <strong> modern web technologies</strong>. I&apos;m passionate about
          both object-oriented and functional programming paradigms, with
          experience in containerization, cloud platforms, and Python
          development.
        </p>

        <h2 className="text-2xl font-bold mt-8 mb-4">Professional Journey</h2>
        <p>
          My career path has taken me from software development to software
          development consulting; freelance development to senior engineering
          and management positions at companies like GeoMarvel, CVS Health,
          Expel, Swimlane, and Cofense. Throughout this journey, I&apos;ve maintained a commitment to
          clean code, effective team leadership, and continuous learning.
        </p>

        <h2 className="text-2xl font-bold mt-8 mb-4">
          Open Source & Community
        </h2>
        <p>
          I maintain several open-source projects including npm packages like{' '}
          <a
            href="https://www.npmjs.com/package/system-restore"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--primary)] hover:text-[var(--secondary)]">
            system-restore
          </a>
          , and actively contribute to the developer community. You can find my
          work on{' '}
          <a
            href={resume.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--primary)] hover:text-[var(--secondary)]">
            GitHub
          </a>{' '}
          and{' '}
          <a
            href="https://gitlab.com/JacobHeater"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--primary)] hover:text-[var(--secondary)]">
            GitLab
          </a>
          , or connect with me on platforms like{' '}
          <a
            href="http://stackoverflow.com/users/2023218/jacob-heater"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--primary)] hover:text-[var(--secondary)]">
            StackOverflow
          </a>{' '}
          and{' '}
          <a
            href="https://www.hackerrank.com/jacobheater"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--primary)] hover:text-[var(--secondary)]">
            HackerRank
          </a>
          .
        </p>

        <h2 className="text-2xl font-bold mt-8 mb-4">Education & Work Style</h2>
        <p>
          I hold a degree from George Mason University where I graduated Cum
          Laude. I currently work remotely and am based in the Washington DC
          Metro Area.
        </p>

        <p className="italic mt-8">
          Looking to collaborate? Feel free to reach out through any of my
          linked profiles in my resume.
        </p>

        <div className="not-prose mt-10 flex justify-center">
          <ButtonLink href="/about/resume">
            View Full Resume
            <ArrowForwardRoundedIcon
              aria-hidden="true"
              className="!text-[1.125rem] -mr-1 transition-transform duration-150 ease-out group-hover:translate-x-0.5"
            />
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
