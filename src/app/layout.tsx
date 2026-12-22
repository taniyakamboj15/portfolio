import type { Metadata } from "next";
import { PROFILE, PROFILE_LINKS } from "@/data/portfolio";
import { getSiteUrl } from "@/lib/site-url";
import "./globals.css";

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Taniya Kamboj — Full-Stack & AI Engineer",
    template: "%s | Taniya Kamboj",
  },
  description:
    "Full-Stack & AI Engineer (1+ year exp) building React/Next.js/Angular apps, React Flow workflow builders (50+ nodes), REST/GraphQL APIs with Node.js & FastAPI, n8n automations, and Pinecone multi-agent RAG platforms.",
  applicationName: "Taniya Kamboj Portfolio",
  authors: [{ name: PROFILE.name, url: PROFILE_LINKS.github || siteUrl }],
  creator: PROFILE.name,
  keywords: [
    "Taniya Kamboj",
    "Full Stack Developer",
    "AI Engineer",
    "GenAI Engineer",
    "Next.js Portfolio",
    "React Flow",
    "LangChain",
    "Pinecone RAG",
    "FastAPI",
    "n8n Automation",
    "Chandigarh",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "Taniya Kamboj — Portfolio",
    title: "Taniya Kamboj — Full-Stack & AI Engineer",
    description:
      "Building React Flow (50+ node) builders, FastAPI/Node backends, n8n automations, and Pinecone multi-agent RAG systems.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Taniya Kamboj — Full-Stack & AI Engineer",
    description:
      "Full-Stack & GenAI Engineer — React Flow, Next.js, FastAPI, LangChain, Pinecone RAG & n8n.",
  },
  icons: {
    icon: [
      { url: "/favicoyn-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/icon.png", sizes: "192x192", type: "image/png" },
      { url: "/software-developer.png", sizes: "512x512", type: "image/png" },
    ],
    shortcut: "/favicon-48x48.png",
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const PERSON_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: PROFILE.name,
  jobTitle: "Associate Software Engineer (Full-Stack & AI)",
  url: siteUrl,
  image: `${siteUrl}/software-developer.png`,
  email: `mailto:${PROFILE_LINKS.email}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Chandigarh",
    addressCountry: "IN",
  },
  worksFor: {
    "@type": "Organization",
    name: "75way Technologies Pvt Ltd",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Graphic Era Deemed to be University",
  },
  sameAs: [PROFILE_LINKS.github, PROFILE_LINKS.linkedin].filter(Boolean),
  knowsAbout: [
    "Full Stack Development",
    "Next.js",
    "Angular",
    "React Flow",
    "TypeScript",
    "Redux",
    "Zustand",
    "GraphQL",
    "Python",
    "FastAPI",
    "LangChain",
    "RAG",
    "Pinecone",
    "n8n",
    "AWS",
    "Docker",
    "MySQL",
    "PostgreSQL",
    "Redis",
    "Vitest",
    "Jest",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#111111] text-[#f4efe6] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_JSON_LD) }}
        />
        {children}
      </body>
    </html>
  );
}
