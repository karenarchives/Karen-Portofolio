import "./globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { incognito, gitlabmono } from "./assets/font/font";
import { Spotlight } from "./components/Motion";
import Network from "./components/Network";
import Navbar from "./components/Navbar";
import { Footer } from "./components/Parts";
import { Providers } from "./providers";
import { profile } from "@/lib/data";

const inter = Inter({ subsets: ["latin"], variable: "--inter" });

export const metadata: Metadata = {
  title: `${profile.name} | Portfolio`,
  description: profile.bio,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${incognito.variable} ${inter.variable} ${inter.className} ${gitlabmono.variable} dark:bg-zinc-900 bg-white dark:text-white text-zinc-700`}>
        <Providers>
          <Network />
          <Spotlight />
          <div className="progress" aria-hidden />
          <Navbar />
          <main className="max-w-7xl mx-auto md:px-16 px-6 lg:mt-24 mt-12">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
