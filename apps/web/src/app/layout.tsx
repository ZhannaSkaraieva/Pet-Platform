import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Footer } from "./components/layout/Footer";
import { Header } from "./components/layout/Header";
import { Sidebar } from "./components/layout/Sidebar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Pet Platform",
    template: "%s | Pet Platform",
  },
  description: "Premium pet lifestyle platform",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body>
        <div className="min-h-screen bg-background text-on-background">
          <Sidebar />
          <div className="min-h-screen md:pl-64">
            <Header />
            <main className="mx-auto max-w-[1200px] px-5 py-12 md:px-10">
              {children}
              <Footer />
            </main>
          </div>
        </div>
      </body>
    </html>
  );
}
