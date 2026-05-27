"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Navbar from "@/components/navbar";
import FraudPopup from "@/components/fraud-popup";
import { MessageCircle, Phone, Mail } from "lucide-react";

// 1. Import font Koulen dari next/font/google
import { Koulen } from "next/font/google";
const koulen = Koulen({ weight: "400", subsets: ["latin"] });

// Kamus Multi-bahasa untuk Konten Halaman Utama
const contentData = {
  downloadBtn: {
    ID: "Unduh Company Profile",
    EN: "Download Company Profile",
  },
  aboutDesc: {
    ID: (
      <>
        adalah agen resmi <span className="font-semibold text-gray-900">Pertamina Patra Niaga</span> yang 
        menyediakan berbagai produk berkualitas dengan pelayanan tercepat dan terbaik. Kami berkomitmen 
        untuk menjadi jaringan distribusi Bio Solar B40 terpercaya di seluruh Indonesia yang menawarkan 
        berbagai pilihan produk berkualitas tinggi dan ramah lingkungan.
      </>
    ),
    EN: (
      <>
        is an official agent of <span className="font-semibold text-gray-900">Pertamina Patra Niaga</span> that 
        provides various quality products with the fastest and best service. We are committed 
        to becoming a trusted Bio Solar B40 distribution network across Indonesia, offering 
        a wide selection of high-quality and environmentally friendly products.
      </>
    ),
  },
  pilar1Title: {
    ID: "Orientasi Integrasi",
    EN: "Integration Orientation",
  },
  pilar1Desc: {
    ID: "Membangun hubungan yang saling menguntungkan dengan memastikan kelancaran operasional dalam jaringan distribusi yang terintegrasi.",
    EN: "Building mutually beneficial relationships by ensuring operational smoothness within an integrated distribution network.",
  },
  pilar2Title: {
    ID: "Potensi Kolaboratif",
    EN: "Collaborative Potential",
  },
  pilar2Desc: {
    ID: "Menciptakan sinergi yang kuat melalui kolaborasi yang menguntungkan bagi semua pihak.",
    EN: "Creating strong synergy through mutually beneficial collaboration for all parties involved.",
  },
  pilar3Title: {
    ID: "Sinergi Kemitraan",
    EN: "Partnership Synergy",
  },
  pilar3Desc: {
    ID: "Menghubungkan Produsen dan Konsumen dengan cara yang efektif dan efisien.",
    EN: "Connecting Producers and Consumers in an effective and efficient manner.",
  },
  vismisSubtitle: {
    ID: "VISI DARI PERUSAHAAN",
    EN: "COMPANY VISION",
  },
  vismisSubtitleMisi: {
    ID: "MISI DARI PERUSAHAAN",
    EN: "COMPANY MISSION",
  },
  visiText: {
    ID: "Menjadi jaringan distribusi Bio Solar B40 yang terpercaya dan beroperasi secara optimal di seluruh Indonesia.",
    EN: "To become a trusted and optimally operating Bio Solar B40 distribution network throughout Indonesia.",
  },
  misi1Text: {
    ID: "Mengembangkan produk inovatif dan menyuguhkan berbagai layanan yang sesuai dengan kebutuhan jaringan kami.",
    EN: "Developing innovative products and providing various services that meet the needs of our network.",
  },
  misi2Text: {
    ID: "Membangun sinergi terbaik untuk menjadi perusahaan terintegrasi dengan standar tinggi dalam tanggung jawab sosial perusahaan.",
    EN: "Building the best synergy to become an integrated company with high standards in corporate social responsibility.",
  },
  footerContact: {
    ID: "Kontak Kami",
    EN: "Contact Us",
  },
  footerAddress: {
    ID: "Alamat",
    EN: "Address",
  },
};

export default function LandingPage() {
  // 1. Inisialisasi state langsung membaca localStorage dengan aman
  const [currentLang, setCurrentLang] = useState<"ID" | "EN">(() => {
    // Karena Next.js menggunakan Server-Side Rendering (SSR), kita harus cek 
    // apakah kode sedang berjalan di browser (window tidak undefined)
    if (typeof window !== "undefined") {
      const savedLang = localStorage.getItem("preferredLang") as "ID" | "EN";
      if (savedLang === "ID" || savedLang === "EN") return savedLang;
    }
    return "ID"; // Default jika belum ada yang tersimpan atau saat di-render di server
  });

  // 2. Fungsi penukar bahasa yang sekaligus menyimpan pilihan ke browser (TETAP SAMA)
  const handleLanguageChange = (lang: React.SetStateAction<"ID" | "EN">) => {
    setCurrentLang((prev) => {
      const nextLang = typeof lang === "function" ? lang(prev) : lang;
      localStorage.setItem("preferredLang", nextLang);
      return nextLang;
    });
  };

  return (
    <main className="relative min-h-screen bg-white overflow-x-hidden font-sans">
      {/* Peringatan Pop-up otomatis */}
      <FraudPopup />

      {/* Gunakan fungsi handleLanguageChange agar state tersimpan di localStorage */}
      <Navbar currentLang={currentLang} setCurrentLang={handleLanguageChange} />

      {/* ================= HERO SECTION ================= */}
      <section className="relative w-full h-[60vh] md:h-[85vh] lg:h-screen bg-[url('/bg-jumbotron.png')] bg-cover bg-bottom flex flex-col justify-between overflow-hidden">
        
        {/* Overlay Gelap Halus di Bagian Atas untuk menjaga keterbacaan Navbar */}
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/50 to-transparent z-10 pointer-events-none" />

        {/* ================= 1. NAVBAR CONTAINER SPACE ================= */}
        <div className="w-full h-20 md:h-24 pointer-events-none" />

        {/* ================= 2. CONTENT CONTAINER (MIDDLE) ================= */}
        <div className="relative z-20 w-full mx-auto px-5 md:px-16 lg:px-24 flex flex-col justify-center flex-grow pt-10">
          
          {/* Wrapper Posisi Relatif untuk Judul & Titik Dekorasi Kiri */}
          <div className="relative max-w-4xl">
            
            {/* Titik Dekorasi Putih (Sebelah Kiri Judul) */}
            <div className="absolute hidden md:block top-[-70px] left-[-70px] opacity-80">
              <img 
                src="data:image/svg+xml,%3csvg%20width='170'%20height='170'%20viewBox='0%200%20170%20170'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3ccircle%20cx='3.90186'%20cy='3.90186'%20r='3.90186'%20fill='white'/%3e%3ccircle%20cx='57.9672'%20cy='3.90186'%20r='3.90186'%20fill='white'/%3e%3ccircle%20cx='112.033'%20cy='3.90186'%20r='3.90186'%20fill='white'/%3e%3ccircle%20cx='166.098'%20cy='3.90186'%20r='3.90186'%20fill='white'/%3e%3ccircle%20cx='3.90186'%20cy='57.9673'%20r='3.90186'%20fill='white'/%3e%3ccircle%20cx='57.9672'%20cy='57.9673'%20r='3.90186'%20fill='white'/%3e%3ccircle%20cx='112.033'%20cy='57.9673'%20r='3.90186'%20fill='white'/%3e%3ccircle%20cx='166.098'%20cy='57.9673'%20r='3.90186'%20fill='white'/%3e%3ccircle%20cx='3.90186'%20cy='112.033'%20r='3.90186'%20fill='white'/%3e%3ccircle%20cx='57.9672'%20cy='112.033'%20r='3.90186'%20fill='white'/%3e%3ccircle%20cx='3.90186'%20cy='166.098'%20r='3.90186'%20fill='white'/%3e%3ccircle%20cx='57.9672'%20cy='166.098'%20r='3.90186'%20fill='white'/%3e%3c/svg%3e" 
                className="h-28 w-auto" 
                alt="dots-left"
              />
            </div>

            {/* Teks Utama yang Menggunakan Font Koulen, Size 100px, Line-height 90px */}
            <div className="relative z-10 space-y-4">
              <h1 className={`${koulen.className} text-[45px] sm:text-[60px] md:text-[75px] lg:text-[100px] leading-[1.1] lg:leading-[90px] text-white drop-shadow-xl font-normal`}>
                <span className="block">WHERE ENERGY</span>
                <span className="block">MEETS EXCELLENCE</span>
              </h1>

              {/* Tombol Unduh Company Profile */}
              <div className="pt-2">
                <a 
                  href="https://backstage.primasynergy.com//1756974969286-compro.pdf" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="inline-flex items-center justify-center bg-[#00528C] hover:bg-[#004170] cursor-pointer text-xs md:text-sm font-medium tracking-wide px-8 h-10 md:h-12 rounded-full text-white shadow-md transition-all duration-300"
                >
                  {contentData.downloadBtn[currentLang]}
                </a>
              </div>
            </div>

          </div>
        </div>

        {/* ================= 3. LAYER DEKORASI KANAN (ELLIPS & TRUK) ================= */}
        {/* Titik Dekorasi Kanan Atas */}
        <div className="absolute right-6 md:right-16 top-32 z-10 opacity-70 hidden sm:block">
          <img 
            src="data:image/svg+xml,%3csvg%20width='170'%20height='171'%20viewBox='0%200%20170%20171'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3ccircle%20cx='3.90186'%20cy='4.8242'%20r='3.90186'%20fill='white'/%3e%3ccircle%20cx='57.9673'%20cy='4.8242'%20r='3.90186'%20fill='white'/%3e%3ccircle%20cx='112.033'%20cy='4.8242'%20r='3.90186'%20fill='white'/%3e%3ccircle%20cx='166.098'%20cy='4.8242'%20r='3.90186'%20fill='white'/%3e%3ccircle%20cx='3.90186'%20cy='58.8896'%20r='3.90186'%20fill='white'/%3e%3ccircle%20cx='57.9673'%20cy='58.8896'%20r='3.90186'%20fill='white'/%3e%3ccircle%20cx='112.033'%20cy='58.8896'%20r='3.90186'%20fill='white'/%3e%3ccircle%20cx='166.098'%20cy='58.8896'%20r='3.90186'%20fill='white'/%3e%3ccircle%20cx='3.90186'%20cy='112.955'%20r='3.90186'%20fill='white'/%3e%3ccircle%20cx='57.9673'%20cy='112.955'%20r='3.90186'%20fill='white'/%3e%3ccircle%20cx='112.033'%20cy='112.955'%20r='3.90186'%20fill='white'/%3e%3ccircle%20cx='166.098'%20cy='112.955'%20r='3.90186'%20fill='white'/%3e%3ccircle%20cx='3.90186'%20cy='167.02'%20r='3.90186'%20fill='white'/%3e%3ccircle%20cx='57.9673'%20cy='167.02'%20r='3.90186'%20fill='white'/%3e%3ccircle%20cx='112.033'%20cy='167.02'%20r='3.90186'%20fill='white'/%3e%3ccircle%20cx='166.098'%20cy='167.02'%20r='3.90186'%20fill='white'/%3e%3c/svg%3e" 
            className="h-24 md:h-32 w-auto" 
            alt="dots-right"
          />
        </div>

        {/* Background Lingkaran Putih Transparan Besar (Ellips) */}
        <div className="absolute right-[-140px] bottom-[-100px] sm:right-[-160px] sm:bottom-[-140px] lg:right-[-320px] lg:bottom-[-350px] z-10 pointer-events-none">
          <img 
            src="/ellips.svg" 
            className="h-[350px] sm:h-[500px] md:h-[700px] lg:h-[1050px] xl:h-[1150px] w-auto opacity-40 mix-blend-screen" 
            alt="ellips-bg"
          />
        </div>

        {/* Asset Truk Fuso Biru Utama */}
        <div className="absolute right-[-20px] sm:right-[-60px] md:right-[-100px] xl:right-[-140px] bottom-[-30px] sm:bottom-[-50px] md:bottom-[-60px] xl:bottom-[-80px] z-15 pointer-events-none">
          <img 
            src="/truck.png" 
            className="w-[260px] sm:w-[380px] md:w-[520px] lg:w-[680px] xl:w-[860px] h-auto object-contain" 
            alt="truck"
          />
        </div>

      </section>

      {/* ================= ABOUT SECTION ================= */}
      <section className="py-16 px-6 md:py-24 md:px-16 lg:px-24 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start relative">
        {/* Sisi Kiri: Dekorasi Pola Titik (Dot Matrix) */}
        <div className="hidden lg:block lg:col-span-2 pt-4">
          <div className="grid grid-cols-4 gap-3 opacity-20">
            {Array.from({ length: 24 }).map((_, i) => (
              <div key={i} className="w-2 h-2 bg-blue-900 rounded-full"></div>
            ))}
          </div>
        </div>

        {/* Sisi Kanan: Deskripsi Teks & Gambar Operasional */}
        <div className="lg:col-span-10 space-y-8">
          <div className="space-y-4">
            <h2 className="font-krona text-xl md:text-2xl text-[#003B6B] tracking-wide">
              PT. Prima Synergy Petroleum Indonesia
            </h2>
            <p className="font-spartan text-xl md:text-2xl text-[#003B6B] leading-relaxed text-justify max-w-4xl">
              {contentData.aboutDesc[currentLang]}
            </p>
          </div>

          {/* Image Showcase */}
          <div className="relative w-full h-[250px] md:h-[450px] rounded-xl overflow-hidden shadow-xl border">
            <Image
              src="/bg-about.png" 
              alt="Operational Team and Truck"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* ================= VALUE / 3 PILAR SECTION ================= */}
      <section className="pb-20 px-3 md:px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 text-center">
          {/* Pilar 1 */}
          <div className="space-y-3">
            <h3 className="font-krona text-lg md:text-xl font-bold text-[#004B87] tracking-wider uppercase">
              {contentData.pilar1Title[currentLang]}
            </h3>
            <p className="font-spartan text-lg md:text-xl   text-[#004B87] leading-relaxed max-w-xs mx-auto">
              {contentData.pilar1Desc[currentLang]}
            </p>
          </div>

          {/* Pilar 2 */}
          <div className="space-y-3 py-6 md:py-0">
            <h3 className="font-krona text-lg md:text-xl font-bold text-[#004B87] tracking-wider uppercase">
              {contentData.pilar2Title[currentLang]}
            </h3>
            <p className="font-spartan text-lg md:text-xl   text-[#004B87] leading-relaxed max-w-xs mx-auto">
              {contentData.pilar2Desc[currentLang]}
            </p>
          </div>

          {/* Pilar 3 */}
          <div className="space-y-3">
            <h3 className="font-krona text-lg md:text-xl font-bold text-[#004B87] tracking-wider uppercase">
              {contentData.pilar3Title[currentLang]}
            </h3>
            <p className="font-spartan text-lg md:text-xl   text-[#004B87] leading-relaxed max-w-xs mx-auto">
              {contentData.pilar3Desc[currentLang]}
            </p>
          </div>
        </div>
      </section>

      {/* ================= VISI & MISI SECTION ================= */}
      <section className="relative w-full h-full bg-[url('/bg-visimisi.png')] bg-bottom bg-cover overflow-hidden">
        {/* Blue Overlay */}
        <div className="relative w-full h-full text-white bg-[#1579C0]/70 px-5 md:px-16 lg:px-32 pt-16 pb-16 md:pt-24 md:pb-32">
          
          {/* Peta Indonesia Transparan */}
          <div className="absolute top-0 right-0 w-full md:w-[60%] h-[350px] md:h-[530px] opacity-70 pointer-events-none z-10">
            <Image
              src="/indo-map.png"
              alt="Indonesia Map"
              fill
              className="object-contain object-right-top"
            />
          </div>

          {/* Wrapper Content Utama */}
          <div className="relative z-20 max-w-7xl mx-auto flex flex-col gap-16 md:gap-24">
            
            {/* ================= BLOK VISI ================= */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-5xl">
              <div className="md:col-span-3">
                <h1 className="font-koulen text-6xl md:text-8xl lg:text-9xl tracking-wide leading-none drop-shadow-md">
                  VISI
                </h1>
                <h2 className="font-krona text-base md:text-lg lg:text-xl tracking-widest text-white/90 mt-1">
                  {contentData.vismisSubtitle[currentLang]}
                </h2>
              </div>
              <div className="md:col-span-2 mt-4">
                <p className="font-spartan text-lg md:text-xl lg:text-2xl font-light leading-relaxed text-white/90">
                  {contentData.visiText[currentLang]}
                </p>
              </div>
            </div>

            {/* ================= BLOK MISI ================= */}
            <div className="grid grid-cols-1 md:grid-cols-3">
              <div className="hidden md:block"></div>
              
              <div className="md:col-span-2 grid grid-cols-1 gap-12">
                <div>
                  <h1 className="font-koulen text-6xl md:text-8xl lg:text-9xl tracking-wide leading-none drop-shadow-md">
                    MISI
                  </h1>
                  <h2 className="font-krona text-base md:text-lg lg:text-xl tracking-widest text-white/90 mt-1">
                    {contentData.vismisSubtitleMisi[currentLang]}
                  </h2>
                </div>

                {/* List Misi */}
                <div className="space-y-12 max-w-2xl">
                  {/* Misi 1 */}
                  <div className="flex flex-col md:flex-row items-center md:items-start gap-6 text-center md:text-left">
                    <div className="shrink-0">
                      <img src="/idea-icon.svg" className="h-16 md:h-20 lg:h-24 w-auto" alt="Idea Icon" />
                    </div>
                    <p className="font-spartan text-base md:text-lg lg:text-xl font-light leading-relaxed text-white/90 pt-2">
                      {contentData.misi1Text[currentLang]}
                    </p>
                  </div>

                  {/* Misi 2 */}
                  <div className="flex flex-col md:flex-row items-center md:items-start gap-6 text-center md:text-left">
                    <div className="shrink-0">
                      <img src="/global-icon.svg" className="h-20 md:24 w-auto" alt="Global Icon" />
                    </div>
                    <p className="font-spartan text-base md:text-lg lg:text-xl font-light leading-relaxed text-white/90 pt-2">
                      {contentData.misi2Text[currentLang]}
                    </p>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ================= FOOTER SECTION ================= */}
      <footer className="relative bg-white text-gray-800 py-16 px-6 md:px-16 lg:px-24 border-t border-gray-100 overflow-hidden">
        <div className="absolute left-[-40px] bottom-[-40px] w-64 h-64 opacity-[0.03] pointer-events-none select-none">
          <div className="w-full h-full bg-blue-900 rounded-full border-[32px] border-blue-900 flex items-center justify-center">
            <div className="w-24 h-24 bg-transparent border-[16px] border-blue-900 rounded-full"></div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 relative z-10">
          <div className="hidden md:block md:col-span-4" />

          {/* Kontak Kami */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="font-krona text-2xl text-[#003B6B] tracking-wider uppercase border-b pb-2">
              {contentData.footerContact[currentLang]}
            </h4>
            <div className="font-spartan space-y-3 text-lg font-medium text-gray-600">
              <a href="tel:08116540207" className="flex items-center space-x-3 hover:text-blue-600 transition-colors group">
                <div className="p-2 bg-blue-700 text-[#ffffff] rounded-full group-hover:bg-blue-100 transition-colors">
                  <Phone className="w-4 h-4" />
                </div>
                <span>08116540207</span>
              </a>
              <a href="mailto:admin@primasynergy.com" className="flex items-center space-x-3 hover:text-blue-600 transition-colors group">
                <div className="p-2 bg-blue-700 text-[#ffffff] rounded-full group-hover:bg-blue-100 transition-colors">
                  <Mail className="w-4 h-4" />
                </div>
                <span className="break-all">admin@primasynergy.com</span>
              </a>
            </div>
          </div>

          {/* Alamat */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="font-krona text-2xl text-[#003B6B] tracking-wider uppercase border-b pb-2">
              {contentData.footerAddress[currentLang]}
            </h4>
            <div className="font-spartan space-y-2 text-base md:text-lg text-gray-600 leading-relaxed font-medium">
              <p className="font-bold text-gray-900">Prima Synergy Petroleum Indonesia</p>
              <p>
                Komplek Pergudangan Mega Trans Center<br />
                Jl. Sisingamangaraja No. 8V, Bangun Sari,<br />
                Tanjung Morawa Kabupaten Deli Serdang,<br />
                Sumatera Utara
              </p>
            </div>
          </div>
        </div>
      </footer>

      {/* ================= FLOATING WHATSAPP BUTTON ================= */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end space-y-2">
        {/* Logo Pertamina Rekanan */}
        <div className="bg-white/90 p-2 rounded-md shadow-md border flex items-center space-x-1 backdrop-blur-sm mb-1 scale-90 md:scale-100 transform origin-bottom-right">
          <div className="text-[9px] font-bold text-gray-500 leading-none text-right">
            OFFICIAL<br/><span className="text-red-600">PARTNER</span>
          </div>
          <div className="font-black text-xs italic tracking-tighter text-blue-800">
            PERTAMINA <span className="text-red-500 text-[10px]">PATRA NIAGA</span>
          </div>
        </div>

        {/* Tombol WA */}
        <a
          href="https://wa.me/628116540207"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#25D366] hover:bg-[#20ba5a] text-white p-3 md:p-4 rounded-full shadow-2xl transition-all duration-300 hover:scale-110 flex items-center justify-center group"
          aria-label="Hubungi kami via WhatsApp"
        >
          <MessageCircle className="w-6 h-6 md:w-7 h-7 fill-white text-[#25D366]" />
        </a>
      </div>
    </main>
  );
}