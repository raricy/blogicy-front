import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { Analytics } from "@vercel/analytics/next";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Artyom Saakyants - Backend Engineer & Frontend Developer",
  description: "Artyom Saakyants - Backend Engineer & Frontend Developer",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{__html: `try {
          const theme = localStorage.getItem("blogicy-theme");
          if (theme === "light" || theme === "dark") document.documentElement.dataset.themePreference = theme;
        } catch {}`}} />
      </head>
      <body className="min-h-full">
        <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-6 sm:px-8">
          <Header />
          {children}
          <Footer />
        </div>
        <Analytics />
      </body>
    </html>
  );
}
