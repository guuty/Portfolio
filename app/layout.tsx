import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { profile } from "@/data/profile";
import "./globals.css"; 
import Nav from "@/app/components/Nav";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: `${profile.name.first} ${profile.name.last} · Ciberseguridad y desarrollo`,
  description: profile.about.statement,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} antialiased motion-safe:scroll-smooth`}
    >
      <body className="font-sans">
        <Nav />
        {children}
      </body>
    </html>
  );
}
