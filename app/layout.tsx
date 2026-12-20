
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import ThemeProvider from "@/components/providers/ThemeProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  // metadataBase: new URL("https://your-domain.com"),
  title: {
    default: "Sudheer Das | Full Stack Developer",
    template: "%s | Sudheer Das",
  },
  description:
    "I'm Sudheer Das, a Computer Engineer and Full Stack Developer from Nepal. Explore my projects, technical skills, and experience.",
  keywords: [
    "Sudheer Das",
    "Full Stack Developer",
    "Computer Engineer",
    "React Developer",
    "Next.js Developer",
    "Node.js Developer",
    "Nepal Developer",
  ],
  authors: [{ name: "Sudheer Das" }],
  openGraph: {
    title: "Sudheer Das | Full Stack Developer",
    description:
      "Explore my projects, skills, and journey as a Full Stack Developer.",
    // url: "https://your-domain.com",
    siteName: "Sudheer Das Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sudheer Das | Full Stack Developer",
    description:
      "Computer Engineer and Full Stack Developer from Nepal.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
