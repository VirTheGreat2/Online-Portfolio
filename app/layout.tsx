import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { brand } from "@/lib/brand";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "VTG",
  description: `${brand.name} is a web development studio creating high-impact websites, web applications, and business systems.`,
  metadataBase: new URL("https://vtgtechph.com"),
  icons: {
    icon: brand.tab_logo_url,
    shortcut: brand.tab_logo_url,
    apple: brand.tab_logo_url,
  },
  openGraph: {
    title: "VTG",
    description: `${brand.name} is a web development studio creating high-impact websites, web applications, and business systems.`,
    url: "https://vtgtechph.com",
    siteName: brand.name,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "VTG",
    description: `${brand.name} is a web development studio creating high-impact websites, web applications, and business systems.`,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} bg-black text-slate-100 antialiased selection:bg-red-600/40 selection:text-white font-sans`}
        suppressHydrationWarning
      >
        {children}
        <Analytics />
      </body>
    </html>
  );
}
