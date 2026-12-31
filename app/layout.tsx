import type { Metadata } from "next";
import "./globals.css";
import "./portfolio.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Social from "@/components/Social";
import Effects from "@/components/Effects";

export const metadata: Metadata = {
  title: "Deepak Kumar | Front-End Engineer",
  description: "Frontend Developer specializing in React.js, Next.js and TypeScript.",
  icons: { icon: "/assets/images/favicon.png" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Syncopate:wght@700&family=Plus+Jakarta+Sans:wght@300;400;500;600&display=swap" />
      </head>
      <body>
        <div id="scroll-progress-container"><div id="scroll-progress-bar" /></div>
        <div id="cursor" className="hidden md:block" />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <Social />
        <Effects />
      </body>
    </html>
  );
}
