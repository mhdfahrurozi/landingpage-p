import type { Metadata } from "next";
import { Koulen, Krona_One, League_Spartan } from "next/font/google";
import "./globals.css";

// 1. Font Utama Judul Jumbotron (Hero)
const koulenFont = Koulen({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-koulen",
});

// 2. Font Kedua untuk Judul Section (Sub-heading)
const kronaFont = Krona_One({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-krona",
});

// 3. Font Ketiga untuk Paragraf / Deskripsi Teks
const spartanFont = League_Spartan({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-spartan",
});

export const metadata: Metadata = {
  title: "PT. Prima Synergy Petroleum Indonesia",
  description: "Agen Resmi Pertamina Patra Niaga",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${koulenFont.variable} ${kronaFont.variable} ${spartanFont.variable} h-full antialiased`}
    >
      {/* Set font default body menggunakan League Spartan (karena teks terbanyak adalah paragraf) */}
      <body className={`${spartanFont.className} min-h-full flex flex-col`}>
        {children}
      </body>
    </html>
  );
}