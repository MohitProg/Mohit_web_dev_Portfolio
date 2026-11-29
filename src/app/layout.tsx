import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/sonner';

export const metadata: Metadata = {
  title: 'Mohit Sharma — Software Developer',
  description:
    'Personal portfolio of Mohit Sharma, Software Developer specializing in full-stack web development, MERN architecture, and real-time systems.',
  keywords: [
    'Mohit Sharma',
    'Software Developer',
    'Full-Stack Developer',
    'MERN Stack',
    'React.js',
    'Node.js',
    'TypeScript',
    'Web Architecture',
  ],
  authors: [{ name: 'Mohit Sharma' }],
  icons: {
    icon: [
      { url: '/favicon.ico' },
    ],
  },
  openGraph: {
    title: 'Mohit Sharma — Software Developer',
    description:
      'Building thoughtful digital experiences through code. Full-stack web development, backend architecture, and practical engineering.',
    type: 'website',
    locale: 'en_US',
    siteName: 'Mohit Sharma Portfolio',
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
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#F6F4EF] text-[#181A18] font-sans antialiased selection:bg-[#1F4E3D] selection:text-[#F6F4EF]">
        {children}
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: '#EFECE6',
              color: '#181A18',
              border: '1px solid #DDD8CE',
              fontFamily: 'var(--font-mono)',
              fontSize: '12px',
            },
          }}
        />
      </body>
    </html>
  );
}
