import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Little Chefs, Big Adventures | Transform Mealtime Into an Adventure",
  description:
    "Help your child build a healthy relationship with food through interactive tools, sensory-based recipes, and the magic of The River Inside Tommy. Turn picky eaters into adventurous little chefs!",
  keywords: [
    "picky eaters",
    "children nutrition",
    "healthy eating kids",
    "sensory food",
    "mealtime solutions",
    "The River Inside Tommy",
  ],
  openGraph: {
    title: "Little Chefs, Big Adventures",
    description:
      "Transform your child's relationship with food through adventure, education, and play.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
