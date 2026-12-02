import "./globals.css";
import Script from "next/script";
import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import ChatWidget from "@/components/chatbot/ChatWidget";
import { getYearsOfExperience } from "@/constants/experience";
import { GoogleAnalyticsPageview } from "@/components/analytics/GoogleAnalyticsPageview";
import { FAQ_ITEMS } from "@/content/faq";

const SITE_TITLE =
  "Ayushi Diyora | Frontend & Full-Stack Next.js Developer";
const JOB_TITLE = "Ayushi Diyora | Frontend & Full-Stack Next.js Developer";
const SITE_URL = "https://ayushi-dev.vercel.app";
const yearsExp = getYearsOfExperience();

export const metadata: Metadata = {
  title: SITE_TITLE,
  description:
    `Portfolio of Ayushi, a passionate ${JOB_TITLE} with ${yearsExp}+ years of experience building performant, scalable web applications using the MERN stack, Next.js, and TypeScript.`,
  keywords: ["Ayushi", "Full Stack Developer", "Next.js", "React", "MERN Stack", "Frontend Developer", "Backend Developer", "Software Engineer", "Surat", "Gujarat"],
  authors: [{ name: "Ayushi", url: "https://ayushi-dev.vercel.app/" }],
  creator: "Ayushi",
  publisher: "Ayushi",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: "https://ayushi-dev.vercel.app/",
  },
  openGraph: {
    title: SITE_TITLE,
    description: `Check out my latest web development projects, skills, and experience as a ${JOB_TITLE}.`,
    url: "https://ayushi-dev.vercel.app/",
    siteName: "Ayushi's Portfolio",
    images: [
      {
        url: "https://ayushi-dev.vercel.app/images/hero_banner.jpg",
        width: 1200,
        height: 630,
        alt: "Ayushi Portfolio Preview",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: `Portfolio of Ayushi, a passionate ${JOB_TITLE} building performant web apps.`,
    images: ["https://ayushi-dev.vercel.app/images/hero_banner.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  verification: {
    google: "fMJzsrlRcdAyDRIyX7gUhqMoZeDMDsHbepeOoa2-CWk",
    other: {
      "msvalidate.01": "D6C5D45776672C74761BA9D185A7755D",
    },
  },
  // GEO (Geographic) Optimization
  other: {
    "geo.region": "IN-GJ",
    "geo.placename": "Surat",
    "geo.position": "21.1702;72.8311",
    "ICBM": "21.1702, 72.8311",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: "Ayushi Diyora",
        alternateName: "Ayushi",
        url: `${SITE_URL}/`,
        image: `${SITE_URL}/images/hero_banner.jpg`,
        jobTitle: JOB_TITLE,
        worksFor: {
          "@type": "Organization",
          name: "CodeAlchemy Pvt Ltd",
        },
        address: {
          "@type": "PostalAddress",
          addressLocality: "Surat",
          addressRegion: "Gujarat",
          addressCountry: "IN",
        },
        knowsAbout: [
          "React.js",
          "Next.js",
          "TypeScript",
          "JavaScript",
          "Tailwind CSS",
          "Node.js",
          "Express.js",
          "MongoDB",
          "Supabase",
          "TanStack Query",
          "Redux Toolkit",
          "Full-Stack Development",
        ],
        sameAs: [
          "https://github.com/aayud22",
          "https://www.linkedin.com/in/ayushie-diyora",
        ],
        email: "aayushid81@gmail.com",
        telephone: "+918780684875",
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: SITE_TITLE,
        publisher: { "@id": `${SITE_URL}/#person` },
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        mainEntity: FAQ_ITEMS.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };

  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body className="bg-slate-50 text-slate-900 antialiased selection:bg-slate-900 selection:text-white" suppressHydrationWarning>
        {process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID}', {
                  anonymize_ip: true
                });
              `}
            </Script>
            <GoogleAnalyticsPageview />
          </>
        )}
        {children}
        <Analytics />
        <ChatWidget />
      </body>
    </html>
  );
}
