import type { Metadata } from 'next';
import './globals.css';
import { ThemeProvider } from '@/components/shared/ThemeProvider';
import { Toaster } from '@/components/ui/sonner';

export const metadata: Metadata = {
  metadataBase: new URL('https://webtechversion2.web.app'),
  title: 'Mohit Sharma | Full Stack (MERN) Developer',
  description:
    'Full Stack (MERN) Developer with ~1.5 years experience building scalable web applications, real-time live streaming modules (Janus WebRTC, WebSockets), and enterprise software. BCA graduate from Amity University.',
  keywords: [
    'Mohit Sharma',
    'Full Stack Developer',
    'MERN Stack Developer',
    'React Developer',
    'Next.js Developer',
    'Node.js Developer',
    'Janus WebRTC',
    'WebSockets',
    'Delhi Web Developer',
    'Software Engineer',
  ],
  authors: [{ name: 'Mohit Sharma' }],
  icons: {
    icon: [
      { url: '/images/mohit_portrait.jpeg', type: 'image/jpeg' },
    ],
    shortcut: '/images/mohit_portrait.jpeg',
    apple: '/images/mohit_portrait.jpeg',
  },
  openGraph: {
    title: 'Mohit Sharma | Full Stack (MERN) Developer',
    description:
      'Explore projects, engineering experience, and technical skills of Mohit Sharma — Full Stack MERN Developer specializing in high-performance web systems and real-time streaming.',
    type: 'website',
    locale: 'en_US',
    url: 'https://webtechversion2.web.app',
    images: [
      {
        url: '/images/mohit_portrait.jpeg',
        width: 800,
        height: 800,
        alt: 'Mohit Sharma',
      },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/images/mohit_portrait.jpeg" type="image/jpeg" />
        <link rel="apple-touch-icon" href="/images/mohit_portrait.jpeg" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen font-sans antialiased selection:bg-cyan-500/30 selection:text-white">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster position="bottom-right" />
        </ThemeProvider>
      </body>
    </html>
  );
}
