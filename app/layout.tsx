import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const role = "Senior Software Engineer & AI Engineering Consultant";
const description =
  "Meherwer Ali builds enterprise AI platforms, AI-assisted delivery workflows, and AI-integrated software with TypeScript, NestJS, Java, and Spring Boot.";

export const metadata: Metadata = {
  metadataBase: new URL("https://meherwerali.github.io"),
  title: `Meherwer Ali — ${role}`,
  description,
  openGraph: {
    title: role,
    description,
    images: [{ url: "/og.png", width: 1731, height: 909, alt: "AI platforms, AI-assisted delivery, and the distributed systems behind them." }],
  },
  twitter: {
    card: "summary_large_image",
    title: role,
    description,
    images: ["/og.png"],
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${jetBrainsMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
