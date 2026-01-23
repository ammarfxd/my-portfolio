import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/NavBar";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "AmmarFxd",
  description: "Fakhruddin Ammar Frontend Developer Portfolio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen relative font-sans text-slate-300 selection:bg-primary selection:text-white">
        {/* Ambient background gradients */}
        <div className="fixed top-0 left-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[100px] -translate-x-1/2 -translate-y-1/2 -z-10" />
        <div className="fixed bottom-0 right-0 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[100px] translate-x-1/2 translate-y-1/2 -z-10" />

        <Navbar />

        <main className="container mx-auto px-6 sm:px-12 max-w-7xl">
          {children}
        </main>

        <footer className="py-8 text-center text-slate-600 text-sm border-t border-slate-800/50 mt-20">
          <p>
            © {new Date().getFullYear()} AmmarFxd. Designed & Built with
            precision.
          </p>
        </footer>

        <div className="grain-overlay" />
      </body>
    </html>
  );
}
