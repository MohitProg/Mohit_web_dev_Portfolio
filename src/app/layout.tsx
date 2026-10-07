import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Mohit Sharma | Full Stack (MERN) Developer',
  description:
    'Full Stack (MERN) Developer with 1+ year experience building scalable web applications, real-time live streaming modules (WebSockets), and enterprise software. BCA graduate from Amity University.',
  keywords: [
    'Mohit Sharma',
    'Full Stack Developer',
    'MERN Stack Developer',
    'React Developer',
    'Next.js Developer',
    'Node.js Developer',
    'WebSockets',
    'Delhi Web Developer',
    'Software Engineer',
  ],
  authors: [{ name: 'Mohit Sharma' }],
  openGraph: {
    title: 'Mohit Sharma | Full Stack (MERN) Developer',
    description:
      'Explore projects, engineering experience, and technical skills of Mohit Sharma — Full Stack MERN Developer specializing in high-performance web systems and real-time streaming.',
    type: 'website',
    locale: 'en_US',
    url: 'https://webtechversion2.web.app',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-white text-slate-900 font-sans antialiased selection:bg-blue-100 selection:text-blue-900">
        {children}
      </body>
    </html>
  );
}

