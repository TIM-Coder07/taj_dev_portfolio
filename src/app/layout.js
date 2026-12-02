import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import AppNavbar from "@/Component/Navbar";
import Footer from "@/Component/Footer";
import MotionEffects from "@/Component/MotionEffects";
import CodeCursorFx from "@/Component/CodeCursorFx";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata = {
  title: "Taj Ibne Masud | Full-Stack Developer",
  description: "Portfolio of Taj Ibne Masud, a full-stack MERN developer from Dhaka building fast, responsive web apps with React, Next.js, Node.js and MongoDB.",
  keywords: ["Taj Ibne Masud", "Full-Stack Developer", "MERN Stack", "React", "Next.js"],
};

export default function RootLayout({ children }) {
  return <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}><body className="min-h-full flex flex-col"><MotionEffects /><AppNavbar />{children}<Footer /><CodeCursorFx /></body></html>;
}