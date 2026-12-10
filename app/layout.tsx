import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { personalInfo, siteUrl, basePath } from "@/lib/profile";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

const title = `${personalInfo.name} | ${personalInfo.title}`;
const xHandle = personalInfo.twitter
  ? `@${personalInfo.twitter.split("/").pop()}`
  : undefined;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description: personalInfo.description,
  alternates: { canonical: "/" },
  icons: {
    icon: [
      { url: `${basePath}/favicon.ico`, sizes: "48x48" },
      { url: `${basePath}/icon-192.png`, type: "image/png", sizes: "192x192" },
    ],
    apple: `${basePath}/apple-touch-icon.png`,
  },
  openGraph: {
    title,
    description: personalInfo.description,
    url: "/",
    siteName: personalInfo.name,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary",
    title,
    description: personalInfo.description,
    creator: xHandle,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        className={`${jetbrainsMono.variable} ${inter.variable} font-mono antialiased bg-[#050505] text-[#ededed]`}
      >
        {children}
      </body>
    </html>
  );
}
