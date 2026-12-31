import type { Metadata, Viewport } from "next";
import { DM_Sans, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { DatabuddyAnalytics } from "@/components/databuddy";
import { SoundEffects } from "@/components/sound-effects";
import { ThemeProvider } from "@/components/theme-provider";
import { SITE_URL } from "@/lib/constants";
import { PERSON_DESCRIPTION, PERSON_NAME } from "@/utils/data/person";

const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-sans" });

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

export const metadata: Metadata = {
  alternates: { canonical: "./" },
  description: PERSON_DESCRIPTION,
  metadataBase: new URL(SITE_URL),
  openGraph: {
    images: [
      { alt: PERSON_NAME, height: 460, url: "/images/me.webp", width: 460 },
    ],
    siteName: PERSON_NAME,
    type: "website",
    url: "./",
  },
  title: {
    default: PERSON_NAME,
    template: `%s by ${PERSON_NAME}`,
  },
  twitter: { card: "summary", creator: "@dominikkoch" },
};

export const viewport: Viewport = {
  themeColor: [
    { color: "#fafafa", media: "(prefers-color-scheme: light)" },
    { color: "#18181b", media: "(prefers-color-scheme: dark)" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      className={`${dmSans.variable} [scrollbar-gutter:stable]`}
      lang="en"
      suppressHydrationWarning
    >
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <DatabuddyAnalytics />
        <SoundEffects />
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          disableTransitionOnChange
          enableSystem
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
