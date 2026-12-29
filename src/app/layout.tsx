import type { Metadata } from 'next';
import { Geist, Geist_Mono, Whisper } from 'next/font/google';
import './globals.css';
import LayoutClient from './layout-client';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

// Logo script font (used by the .cursive class)
const whisper = Whisper({
  variable: '--font-whisper',
  weight: '400',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://jacobheater.com'),
  title: {
    default: 'Jacob Heater - Principal Software Engineer',
    template: '%s',
  },
  description:
    "Jacob Heater's personal website, resume, blog, and portfolio. Principal Software Engineer based in the Washington DC Metro Area. Explore blog entries on technology, theology, apologetics, rational faith, and more.",
  keywords:
    'Jacob Heater, software engineer, engineering manager, Principal Software Engineer, resume, blog, portfolio, JavaScript, TypeScript, React, Next.js, Node.js, C#, .NET, Python, Washington DC Metro Area, open source, technology, leadership, theology, apologetics, rational theology, revelation, reorganization, faith, Christianity, cloud, DevOps, AWS, GCP, Docker, Kubernetes, Terraform, CI/CD, Agile, Scrum, management, servant leadership, system-restore, npm, StackOverflow, HackerRank, LinkedIn',
  authors: [{ name: 'Jacob Heater' }],
  robots: 'index, follow',
  openGraph: {
    title: 'Jacob Heater - Principal Software Engineer',
    description:
      "Jacob Heater's personal website, resume, blog, and portfolio. Principal Software Engineer based in the Washington DC Metro Area. Explore blog entries on technology, theology, apologetics, rational faith, and more.",
    type: 'website',
    url: 'https://jacobheater.com/',
    images: [
      {
        url: 'https://jacobheater.com/portrait.jpg',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Jacob Heater - Principal Software Engineer',
    description:
      "Jacob Heater's personal website, resume, blog, and portfolio. Principal Software Engineer based in the Washington DC Metro Area. Explore blog entries on technology, theology, apologetics, rational faith, and more.",
    images: ['https://jacobheater.com/portrait.jpg'],
  },
};

const themeInitScript = `
(function() {
  try {
    var theme = localStorage.getItem('jacobheater-theme');
    if (theme === 'light' || theme === 'dark') {
      document.body.classList.remove('dark', 'light');
      document.body.classList.add(theme);
    }
  } catch (e) {}
})();
`;

// Cloudflare Web Analytics: cookieless page views. The site token is public by
// design, and Cloudflare only accepts beacons from jacobheater.com.
const cloudflareBeaconConfig = JSON.stringify({
  token: '7317cc14d775487fa2497d0ecdb02e62',
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${whisper.variable}`}>
      <body
        className={`antialiased bg-background text-foreground relative flex flex-col min-h-[calc(100vh-74px)] dark print:m-0 print:p-0`}>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <LayoutClient>{children}</LayoutClient>
        {process.env.NODE_ENV === 'production' && (
          <script
            defer
            src="https://static.cloudflareinsights.com/beacon.min.js"
            data-cf-beacon={cloudflareBeaconConfig}
          />
        )}
      </body>
    </html>
  );
}
