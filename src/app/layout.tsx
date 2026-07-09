import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "BRO University | Race Up Your Brain",
  description:
    "India's next generation deep tech university focused on AI, Neuroscience, Semiconductors, and Future Innovation. Not another traditional university.",
  keywords: [
    "BRO University",
    "deep tech",
    "neuroscience",
    "AI",
    "semiconductor",
    "India university",
    "research",
    "innovation",
  ],
  openGraph: {
    title: "BRO University | Race Up Your Brain",
    description:
      "India's next generation deep tech university. A research driven ecosystem where students become innovators.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="antialiased font-sans">{children}</body>
    </html>
  );
}
