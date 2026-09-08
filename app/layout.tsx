import type { Metadata } from "next";
import { Press_Start_2P, VT323 } from "next/font/google";
import "./globals.css";

const pressStart = Press_Start_2P({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-pixel",
  display: "swap",
});

const vt323 = VT323({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-retro",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://abrarpatel.vercel.app"),
  title: "Abrar Patel — Full-Stack Developer",
  description:
    "MSc IT student & Full-Stack Web Developer specialising in the MERN stack. Building modern, scalable, user-focused web applications.",
  keywords: [
    "Abrar Patel",
    "Full Stack Developer",
    "MERN Stack",
    "React",
    "Node.js",
    "Portfolio",
  ],
  authors: [{ name: "Abrar Patel", url: "https://github.com/abrarpatel0" }],
  openGraph: {
    title: "Abrar Patel — Full-Stack Developer",
    description:
      "MSc IT student & Full-Stack Web Developer specialising in the MERN stack.",
    url: "https://abrarpatel.dev",
    siteName: "Abrar Patel Portfolio",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Abrar Patel — Full-Stack Developer",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Abrar Patel — Full-Stack Developer",
    description: "MSc IT student & Full-Stack Web Developer — MERN Stack.",
    images: ["/og-image.jpg"],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${pressStart.variable} ${vt323.variable}`}>
      <body className="font-retro overflow-x-hidden">{children}</body>
    </html>
  );
}
