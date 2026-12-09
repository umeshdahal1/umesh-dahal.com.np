import { Geist, Geist_Mono } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://umesh-dahal.com.np"),

  title: {
    default: "Umesh Dahal | Physics Researcher",
    template: "%s | Umesh Dahal",
  },

  description:
    "Academic website of Umesh Dahal, a physics student at the Central Department of Physics, Tribhuvan University, Nepal.",

  keywords: [
    "Umesh Dahal",
    "Physics",
    "Tribhuvan University",
    "Computational Physics",
    "Density Functional Theory",
    "Graphene",
    "Nanomaterials",
    "Spectroscopy",
    "Biophysics",
  ],

  authors: [{ name: "Umesh Dahal" }],
  creator: "Umesh Dahal",
  publisher: "Umesh Dahal",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "Umesh Dahal | Physics Researcher",
    description:
      "Academic website of Umesh Dahal, a physics student and aspiring researcher at Tribhuvan University, Nepal.",
    url: "https://umesh-dahal.com.np/",
    siteName: "Umesh Dahal",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/social-preview.png",
        width: 1200,
        height: 630,
        alt: "Umesh Dahal — Academic and Research Website",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Umesh Dahal | Physics Researcher",
    description:
      "Academic website of Umesh Dahal, a physics student at Tribhuvan University, Nepal.",
    images: [
      {
        url: "/social-preview.png",
        alt: "Umesh Dahal — Academic and Research Website",
      },
    ],
  },

  robots: {
    index: true,
    follow: true,
  },
};

const themeScript = `
  (function () {
    try {
      const savedTheme = localStorage.getItem("theme");
      const systemTheme = window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";

      document.documentElement.dataset.theme = savedTheme || systemTheme;
    } catch (error) {
      document.documentElement.dataset.theme = "light";
    }
  })();
`;

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>

      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
