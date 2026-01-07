import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "@/components/Navbar"; // <--- Import this
import Footer from "@/components/Footer"; // <--- Import this
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Bursary Finder SA",
  description: "Find the latest bursaries, internships and graduate programmes in South Africa.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // 👇 THIS IS THE FIX: We added "suppressHydrationWarning" here
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Navbar />  {/* <--- Add this at the top */}     
        {children}  
        <Footer />  {/* <--- Add this at the bottom */}
      </body>
    </html>
  );
}