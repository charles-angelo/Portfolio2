import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Providers } from "./providers";

const pressStart2P = localFont({
  src: [
    {
      path: "../../node_modules/@fontsource/press-start-2p/files/press-start-2p-latin-400-normal.woff2",
      weight: "400",
      style: "normal",
    },
  ],
  variable: "--font-pixel-display",
  display: "swap",
});

const vt323 = localFont({
  src: [
    {
      path: "../../node_modules/@fontsource/vt323/files/vt323-latin-400-normal.woff2",
      weight: "400",
      style: "normal",
    },
  ],
  variable: "--font-pixel-mono",
  display: "swap",
});

const dmSans = localFont({
  src: [
    {
      path: "../../node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2",
      weight: "100 1000",
      style: "normal",
    },
    {
      path: "../../node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-wght-italic.woff2",
      weight: "100 1000",
      style: "italic",
    },
  ],
  variable: "--font-dm-sans",
  display: "swap",
});

const syne = localFont({
  src: [
    {
      path: "../../node_modules/@fontsource-variable/syne/files/syne-latin-wght-normal.woff2",
      weight: "400 800",
      style: "normal",
    },
  ],
  variable: "--font-syne",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://cabc.vercel.app/"),
  title: "Charles Angelo | Web Developer",
  description: "Portfolio of Charles Angelo Cuizon, a Full Stack Web Developer specializing in high-performance scalable web applications using React, Laravel, and MySQL.",
  keywords: ["Charles Angelo Cuizon", "Full Stack Developer", "Web Developer", "ReactJS", "Laravel", "PHP", "MySQL", "Frontend Developer", "Backend Developer", "Software Engineer", "Portfolio"],
  authors: [{ name: "Charles Angelo Cuizon" }],
  openGraph: {
    type: "website",
    url: "https://cabc.vercel.app/",
    title: "Charles Angelo | Web Developer",
    description: "Portfolio of Charles Angelo Cuizon, a Full Stack Web Developer specializing in high-performance scalable web applications using React, Laravel, and MySQL.",
    siteName: "Charles Angelo Portfolio",
    images: [
      {
        url: "https://cabc.vercel.app/img/og-banner.png",
      }
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Charles Angelo | Web Developer",
    description: "Portfolio of Charles Angelo Cuizon, a Full Stack Web Developer specializing in high-performance scalable web applications using React, Laravel, and MySQL.",
    images: ["https://cabc.vercel.app/img/og-banner.png"],
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${syne.variable} ${pressStart2P.variable} ${vt323.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-bg-light dark:bg-bg-dark text-slate-700 dark:text-slate-300 font-sans transition-colors duration-300">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
