import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://adkoma.com"),
  title: "Adkoma Digital | Performance Marketing & Web development",
  description:
    "We help brands generate leads, increase sales, and build scalable digital products with data-driven performance marketing, modern web development, and growth strategies.",
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },
  openGraph: {
    title: "Adkoma Digital | Performance Marketing & Digital Solutions",
    description:
      "Generate leads, web Development, Mobile App, increase sales, and scale your brand with Google & Meta Ads, SEO, Next.js, and React Native development.",
    type: "website",
    images: [{ url: "/favicon.png", width: 512, height: 512, alt: "Adkoma Digital" }],
  },
  twitter: {
    card: "summary",
    title: "Adkoma Digital | Performance Marketing & Web development",
    description:
      "Generate leads, web Development, Mobile App, increase sales, and scale your brand with Google & Meta Ads, SEO, Next.js, and React Native development.",
    images: ["/favicon.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
