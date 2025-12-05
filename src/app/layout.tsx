import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "cyrillic"],
});

export const metadata: Metadata = {
  title: "PoE2 Builder - Path of Exile 2 Build Planner",
  description: "Создавайте и находите лучшие билды для Path of Exile 2. Полный планировщик с пассивным деревом, гемами, экипировкой и DPS калькулятором.",
  keywords: ["Path of Exile 2", "PoE2", "build planner", "builds", "билды", "планировщик"],
  authors: [{ name: "PoE2 Builder Team" }],
  openGraph: {
    title: "PoE2 Builder - Path of Exile 2 Build Planner",
    description: "Создавайте и находите лучшие билды для Path of Exile 2",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className="dark">
      <body
        className={`${inter.variable} font-sans antialiased bg-gray-950 text-gray-100 min-h-screen flex flex-col`}
      >
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
