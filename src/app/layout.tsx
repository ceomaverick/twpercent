import type { Metadata } from "next";
import { Work_Sans } from "next/font/google";
import SharedNavbar from "@/components/shared/SharedNavbar";
import SharedFooter from "@/components/shared/SharedFooter";
import SharedLoader from "@/components/shared/SharedLoader";
import SharedFloatingNav from "@/components/shared/SharedFloatingNav";
import { LoadingProvider } from "@/context/LoadingContext";
import "./globals.css";

const workSans = Work_Sans({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "900"],
  variable: "--font-work-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://twentypercent.in"),
  title: {
    default: "TwentyPercent | Effective Advertising Agency in Mumbai",
    template: "%s | TwentyPercent Designs",
  },
  description: "TwentyPercent is Mumbai's most effective advertising agency. We specialize in web design, branding, and strategic advertising to maximize your business results.",
  keywords: [
    "Advertising Agency Mumbai",
    "Web Design Navi Mumbai",
    "Branding Agency Pune",
    "Creative Copywriter Mumbai",
    "Logo Designer Mumbai",
    "Brochure Design Mumbai",
    "Digital Marketing Agency",
    "Effective Advertising India",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://twentypercent.in",
    siteName: "TwentyPercent Designs",
    title: "TwentyPercent | Effective Advertising Agency in Mumbai",
    description: "TwentyPercent is Mumbai's most effective advertising agency. We specialize in web design, branding, and strategic advertising to maximize your business results.",
  },
  twitter: {
    card: "summary_large_image",
    title: "TwentyPercent | Effective Advertising Agency in Mumbai",
    description: "TwentyPercent is Mumbai's most effective advertising agency. We specialize in web design, branding, and strategic advertising to maximize your business results.",
  },
  icons: {
    icon: [
      { url: "/favicons/favicon-dark.ico", media: "(prefers-color-scheme: light)" },
      { url: "/favicons/favicon.png", media: "(prefers-color-scheme: dark)" },
    ],
    apple: "/favicons/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AdvertisingAgency",
    "name": "TwentyPercent Designs",
    "description": "An 80/20 (Pareto Principle) advertising, branding, and web design agency in Navi Mumbai focused on the vital 20% of strategy and design that drives 80% of business growth.",
    "image": "https://twentypercent.in/img/svg/twenty-nav-logo.svg",
    "url": "https://twentypercent.in",
    "telephone": "+918879094014",
    "areaServed": ["Mumbai", "Navi Mumbai", "Pune", "India"],
    "knowsAbout": [
      "Web Design",
      "Branding & Logo Design",
      "Brand Strategy",
      "Search Engine Optimization",
      "Performance Advertising",
      "Social Media Marketing",
      "Graphic Design",
      "Marketing Collateral"
    ],
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Jui-Kamothe, Sector 7, Kamothe",
      "addressLocality": "Navi Mumbai",
      "postalCode": "410209",
      "addressCountry": "IN"
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday"
      ],
      "opens": "09:00",
      "closes": "18:00"
    }
  };

  return (
    <html lang="en" className={workSans.variable}>
      <head>
        <link
          rel="stylesheet"
          href="https://code.ionicframework.com/ionicons/2.0.1/css/ionicons.min.css"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={workSans.className}>
        <LoadingProvider>
          <div id="sitewrapper">
            <SharedLoader />
            <SharedNavbar />
            {children}
            <SharedFooter />
          </div>
        </LoadingProvider>
      </body>
    </html>
  );
}
