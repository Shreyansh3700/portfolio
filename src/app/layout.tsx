import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import { contact } from "@/content/resume";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://shreyanshpandey.vercel.app";
const title = "Shreyansh Pandey — Data Engineer & AI/ML Engineer";
const description =
  "Portfolio of Shreyansh Pandey, a Data Engineer & AI/ML Engineer specializing in RAG, LLM application architecture, Kafka/Spark streaming pipelines, and FastAPI-based backend systems.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  authors: [{ name: "Shreyansh Pandey" }],
  robots: { index: true, follow: true },
  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName: "Shreyansh Pandey",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Shreyansh Pandey",
  jobTitle: "Data Engineer | AI/ML Engineer",
  email: contact.email,
  sameAs: [contact.linkedin.url, contact.github.url],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col bg-bg text-fg">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <div className="bg-scene" aria-hidden />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
