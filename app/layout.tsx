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

const SITE_URL = "https://abrar-portfolio-mario-theme.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: "/",
  },
  title: "Abrar Patel — Full-Stack Developer",
  description:
    "Final-year MSc IT student (Full-Stack Development, 2026–2027) & Full-Stack Web Developer specialising in the MERN stack. Building modern, scalable, user-focused web applications.",
  keywords: [
    "Abrar Patel",
    "Full Stack Developer",
    "MERN Stack",
    "React",
    "Node.js",
    "Next.js",
    "GLS University",
    "Portfolio",
  ],
  authors: [{ name: "Abrar Patel", url: "https://github.com/abrarpatel0" }],
  openGraph: {
    title: "Abrar Patel — Full-Stack Developer",
    description:
      "Final-year MSc IT student specializing in Full-Stack Development (GLS University, 2025 – 2027 Expected) & MERN Stack Developer.",
    url: SITE_URL,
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
    description:
      "Final-year MSc IT student (Full-Stack Development) & MERN Stack Developer.",
    images: ["/og-image.jpg"],
  },
  robots: { index: true, follow: true },
};

const PERSON_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Abrar Patel",
  url: SITE_URL,
  email: "mailto:abrarpatelxr@gmail.com",
  jobTitle: "Full-Stack Web Developer",
  sameAs: [
    "https://github.com/abrarpatel0",
    "https://linkedin.com/in/abrar-patel",
  ],
  alumniOf: [
    {
      "@type": "CollegeOrUniversity",
      name: "GLS University, Ahmedabad",
    },
    {
      "@type": "CollegeOrUniversity",
      name: "Silver Oak University",
    },
  ],
  knowsAbout: [
    "MERN Stack",
    "React",
    "Next.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "PostgreSQL",
    "Firebase",
    "React Native",
    "Python",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${pressStart.variable} ${vt323.variable}`}>
      <body className="font-retro overflow-x-hidden">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_JSON_LD) }}
        />
        {children}
      </body>
    </html>
  );
}
