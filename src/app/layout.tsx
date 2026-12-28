import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: "Mohit Sharma — Full Stack Developer | React.js | Next.js | Node.js",
  description:
    "Interactive developer portfolio of Mohit Sharma — Full Stack Developer building SaaS and web applications using React, Next.js, Node.js, PostgreSQL, and MongoDB.",
  keywords: [
    "Mohit Sharma",
    "Full Stack Developer",
    "React.js",
    "Next.js",
    "Node.js",
    "PostgreSQL",
    "MongoDB",
    "Prisma",
  ],
  authors: [{ name: "Mohit Sharma" }],
  icons: {
    icon: [{ url: "/favicon.ico" }],
  },
  openGraph: {
    title: "Mohit Sharma — Full Stack Developer | React.js | Next.js | Node.js",
    description:
      "Building meaningful digital experiences through code, creativity, and continuous learning.",
    type: "website",
    locale: "en_US",
    siteName: "Mohit Sharma Portfolio",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-canvas text-ink font-sans antialiased selection:bg-brand selection:text-ink-selection">
        {children}
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: "rgb(var(--color-surface))",
              color: "rgb(var(--color-ink))",
              border: "1px solid rgb(var(--color-edge))",
              fontFamily: "var(--font-mono)",
              fontSize: "12px",
            },
          }}
        />
      </body>
    </html>
  );
}
