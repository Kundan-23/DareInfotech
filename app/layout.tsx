import type { Metadata } from "next";
import { fontInter, fontJetBrains } from "@/lib/utils";
import { ThemeProvider } from "@/components/theme-provider";
import { StructuredData } from "@/components/seo/StructuredData";
import { SmoothScroll } from "@/components/ui/SmoothScroll";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Dare Infotech | Enterprise Scale Digitization & Automation",
    template: "%s | Dare Infotech"
  },
  description: "India's premier partner for e-Governance, High-Volume Data Processing, and Enterprise Document Management (DareDOCS). Transforming legacy infrastructure into digital assets.",
  keywords: ["Digitization Services", "BPO India", "Data Entry", "Enterprise Automation", "DareDOCS", "DareBPM", "Government Contractor", "EDMS", "Document Management"],
  authors: [{ name: "Dare Infotech Solutions" }],
  creator: "Dare Infotech",
  publisher: "Dare Infotech",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://dareinfotech.com",
    title: "Dare Infotech | Building the Digital State",
    description: "We process the data that powers the nation. Discover our enterprise-grade automation and digitization solutions.",
    siteName: "Dare Infotech Solutions",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dare Infotech | Enterprise Automation",
    description: "High-Volume Digitization & Business Process Automation for the modern enterprise.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    }
  }
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className={`${fontInter.variable} ${fontJetBrains.variable}`}>
      <body className="antialiased bg-bg-primary text-text-primary min-h-screen font-sans">
        <StructuredData />
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <SmoothScroll>
            {children}
          </SmoothScroll>
        </ThemeProvider>
      </body>
    </html>
  );
}
