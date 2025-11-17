import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";


export const metadata: Metadata = {
  title: "Swabhimaan - Transforming Lives Through Education & Empowerment",
  description:
    "Swabhimaan is dedicated to creating meaningful change in underserved communities across India through education, empowerment, and sustainable development.",
  keywords:
    "NGO, education, empowerment, sustainable development, India, non-profit, social impact",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html>
      <body>
      <Navbar />
      <main className="flex-grow">{children}</main>
      <Footer />
      </body>
    </html>
  );
}
