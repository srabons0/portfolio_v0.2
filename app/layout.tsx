import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Smooth from "@/components/Smooth";
import Intro from "@/components/Intro";

const display = localFont({
  src: "./fonts/display.woff2",
  variable: "--font-display",
  weight: "300 700",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});
const mono = localFont({
  src: "./fonts/mono.woff2",
  variable: "--font-mono",
  weight: "100 800",
  display: "swap",
  fallback: ["ui-monospace", "monospace"],
});
const title = "Sadman Sakid Srabon | Full Stack Web Developer";
const description =
  "Full stack web developer in Dhaka building complete web apps with React, Next.js, TypeScript, Node.js and MongoDB. Open to full-time roles, Dhaka or remote.";
export const metadata: Metadata = {
  metadataBase: new URL("https://sadmanpfl.netlify.app"),
  title,
  description,
  openGraph: {
    title,
    description,
    type: "website",
    images: [
      {
        url: "/images/portrait.webp",
        width: 1086,
        height: 1448,
        alt: "Portrait of Sadman Sakid",
      },
    ],
  }, // TODO: replace with a proper 1200x630 /og.png
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${display.variable} ${mono.variable} bg-[#0a0a0a] font-display text-white antialiased`}
      >
        {children}
        <Smooth />
        <Intro />
      </body>
    </html>
  );
}
