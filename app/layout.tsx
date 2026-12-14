import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { headers } from "next/headers";
import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { Analytics } from "@vercel/analytics/next";
import { indexMetadata } from "../lib/shareMetadata";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const vercelHost =
    process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL;
  const configuredOrigin =
    process.env.SITE_URL ?? (vercelHost && `https://${vercelHost}`);
  const devHost =
    !configuredOrigin && process.env.NODE_ENV === "development"
      ? (await headers()).get("host")
      : null;

  return {
    ...indexMetadata("home"),
    metadataBase: new URL(
      configuredOrigin ?? `http://${devHost ?? "localhost:3000"}`,
    ),
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#121620" },
  ],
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
        <script
          dangerouslySetInnerHTML={{
            __html: `try {
          const theme = localStorage.getItem("blogicy-theme");
          if (theme === "light" || theme === "dark") document.documentElement.dataset.themePreference = theme;
        } catch {}`,
          }}
        />
      </head>
      <body className="min-h-full">
        <a className="skip-link" href="#main-content">
          Skip to main content
        </a>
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
