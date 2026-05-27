"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/navbar"; 
import FraudPopup from "@/components/fraud-popup"; 
import { MessageCircle, Phone, Mail } from "lucide-react";

// 1. Data Dummy Publikasi dengan dukungan Multi-Bahasa (ID & EN)
const initialPublications = [
  {
    id: 1,
    slug: "pt-prima-synergy-petroleum-indonesia-memperkuat-posisi-sebagai-penyedia-energi-berkualitas",
    date: { ID: "16 Jan 2025", EN: "Jan 16, 2025" },
    title: {
      ID: "PT. Prima Synergy Petroleum Indonesia Memperkuat Posisi Sebagai Penyedia Energi Berkualitas",
      EN: "PT. Prima Synergy Petroleum Indonesia Strengthens Position as Quality Energy Provider"
    },
    excerpt: {
      ID: "PSPINews – PT. Prima Synergy Petroleum Indonesia (PSPI) terus memperkuat posisinya sebagai perusahaan distribusi bahan bakar yang dapat diandalkan dengan menawarkan berbagai produk berkualitas tinggi, termasuk Pertamina Dex, Pertalite, Pertamax, dan Minyak Diesel.",
      EN: "PSPINews – PT. Prima Synergy Petroleum Indonesia (PSPI) continues to strengthen its position as a reliable fuel distribution company by offering various high-quality products, including Pertamina Dex, Pertalite, Pertamax, and Diesel Oil."
    },
    imageUrl: "/publication/pub1.jpg"
  },
  {
    id: 2,
    slug: "keamanan-terjamin-pt-prima-synergy-petroleum-indonesia-mendapatkan-izin-keselamatan-dari-patra-niaga",
    date: { ID: "16 Jan 2025", EN: "Jan 16, 2025" },
    title: {
      ID: "Keamanan Terjamin! PT. Prima Synergy Petroleum Indonesia Mendapatkan Izin Keselamatan dari Patra Niaga",
      EN: "Guaranteed Security! PT. Prima Synergy Petroleum Indonesia Obtains Safety Permit from Patra Niaga"
    },
    excerpt: {
      ID: "PSPINews – PT. Prima Synergy Petroleum Indonesia dengan bangga mengumumkan telah mendapatkan Izin Keselamatan dari Patra Niaga, sebagai bukti komitmen perusahaan terhadap standar keselamatan tertinggi dalam operasional distribusi energi.",
      EN: "PSPINews – PT. Prima Synergy Petroleum Indonesia proudly announces that it has obtained a Safety Permit from Patra Niaga, as evidence of the company's commitment to the highest safety standards."
    },
    imageUrl: "/publication/pub2.jpg"
  },
  {
    id: 3,
    slug: "pt-prima-synergy-petroleum-indonesia-perluas-jangkauan-layanan-ke-wilayah-sulawesi-dan-kalimantan",
    date: { ID: "16 Jan 2025", EN: "Jan 16, 2025" },
    title: {
      ID: "PT. Prima Synergy Petroleum Indonesia Perluas Jangkauan Layanan ke Wilayah Sulawesi dan Kalimantan",
      EN: "PT. Prima Synergy Petroleum Indonesia Expands Service Coverage to Sulawesi and Kalimantan"
    },
    excerpt: {
      ID: "PSPINews – PT. Prima Synergy Petroleum Indonesia terus memperluas jaringan distribusi produknya ke seluruh Indonesia. Setelah sukses beroperasi di wilayah Sumbagut dan MOR 1 pada Juni 2024, serta Sumbagsel dan Kalimantan, kini perusahaan ini resmi melayani pelanggan di Sulawesi (MOR 7).",
      EN: "PSPINews – PT. Prima Synergy Petroleum Indonesia continues to expand its product distribution network throughout Indonesia. After successfully operating in the Sumbagut and MOR 1 regions in June 2024, as well as Sumbagsel and Kalimantan."
    },
    imageUrl: "/publication/pub3.jpg"
  },
  {
    id: 4,
    slug: "pt-prima-synergy-petroleum-indonesia-luncurkan-produk-bio-diesel-b40-untuk-energi-ramah-lingkungan",
    date: { ID: "16 Jan 2025", EN: "Jan 16, 2025" },
    title: {
      ID: "PT. Prima Synergy Petroleum Indonesia Luncurkan Produk Bio Diesel B40 untuk Energi Ramah Lingkungan",
      EN: "PT. Prima Synergy Petroleum Indonesia Launches Bio Diesel B40 Product for Eco-Friendly Energy"
    },
    excerpt: {
      ID: "PSPINews – PT. Prima Synergy Petroleum Indonesia, agen resmi Pertamina, memperkenalkan solusi energi inovatif dengan meluncurkan Bahan Bakar Bio Diesel Solar (B40). Produk ini mengandung 40% minyak sawit dan 60% solar diesel, yang dirancang untuk mendukung program pemerintah.",
      EN: "PSPINews – PT. Prima Synergy Petroleum Indonesia, an official Pertamina agent, introduces an innovative energy solution by launching Bio Diesel Fuel (B40). This product contains 40% palm oil and 60% diesel fuel."
    },
    imageUrl: "/publication/pub4.jpg"
  }
];

// Dictionary Translasi Konten UI Statis
const uiContent = {
  ID: {
    pageTitle: "PUBLIKASI",
    placeholder: "Cari judul atau topik...",
    searchBtn: "CARI",
    notFound: "Tidak ada publikasi yang ditemukan.",
    footerContact: "Kontak Kami",
    footerAddress: "Alamat",
  },
  EN: {
    pageTitle: "PUBLICATIONS",
    placeholder: "Search titles or topics...",
    searchBtn: "SEARCH",
    notFound: "No publications found.",
    footerContact: "Contact Us",
    footerAddress: "Address",
  }
};

export default function PublicationPage() {
  // 1. Ambil preferensi bahasa dari localStorage saat inisialisasi awal (Aman dari SSR)
  const [currentLang, setCurrentLang] = useState<"ID" | "EN">(() => {
    if (typeof window !== "undefined") {
      const savedLang = localStorage.getItem("preferredLang") as "ID" | "EN";
      if (savedLang === "ID" || savedLang === "EN") return savedLang;
    }
    return "ID";
  });
  
  const [searchQuery, setSearchQuery] = useState("");

  // 2. Fungsi penukar bahasa yang sekaligus menyimpan pilihan ke browser (Agar tidak Cascading Render)
  const handleLanguageChange = (lang: React.SetStateAction<"ID" | "EN">) => {
    setCurrentLang((prev) => {
      const nextLang = typeof lang === "function" ? lang(prev) : lang;
      localStorage.setItem("preferredLang", nextLang);
      return nextLang;
    });
  };

  const tUi = uiContent[currentLang];

  // Menyaring data secara real-time langsung saat proses render (Menghilangkan useEffect & State ganda)
  const filteredPublications = initialPublications.filter((pub) => {
    const titleMatch = pub.title[currentLang].toLowerCase().includes(searchQuery.toLowerCase());
    const excerptMatch = pub.excerpt[currentLang].toLowerCase().includes(searchQuery.toLowerCase());
    return titleMatch || excerptMatch;
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <>
      <FraudPopup />
      {/* 3. Gunakan handleLanguageChange untuk menghindari error TS dan menjaga sinkronisasi */}
      <Navbar currentLang={currentLang} setCurrentLang={handleLanguageChange} />
      
      <main className="bg-[#00528C] min-h-screen relative pt-28 pb-16 md:pt-32 md:pb-32">
        <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 md:py-10">
          
          {/* Judul Halaman */}
          <div className="text-center mb-6">
            <h1 className="text-4xl md:text-6xl font-bold tracking-wider text-white uppercase font-sans">
              {tUi.pageTitle}
            </h1>
          </div>

          {/* Form Pencarian */}
          <div className="md:max-w-[1200px] mx-auto mb-8" id="initComponent">
            <form onSubmit={handleSearch} className="flex items-center justify-center gap-2 md:gap-5">
              <div className="relative w-full">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full h-12 md:h-14 bg-white outline-none border border-transparent focus:border-blue-300 px-4 md:px-6 text-base md:text-xl font-light text-gray-800 rounded-sm shadow-inner"
                  placeholder={tUi.placeholder}
                />
              </div>
              <button
                type="submit"
                className="shrink-0 flex items-center justify-center bg-[#599AC8] hover:bg-[#467fa8] transition duration-200 px-6 md:px-10 text-lg md:text-xl font-semibold text-white h-12 md:h-14 rounded-sm tracking-wider shadow-md"
              >
                {tUi.searchBtn}
              </button>
            </form>
          </div>

          {/* Grid Kartu Publikasi */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-4 lg:gap-6 pt-5 md:pt-10">
            {filteredPublications.length > 0 ? (
              filteredPublications.map((pub) => (
                <div key={pub.id}>
                  <Link
                    href={`/publication/${pub.slug}`}
                    className="shadow-xl overflow-hidden bg-slate-100 group block rounded-lg h-full transition duration-300 transform hover:-translate-y-1 border border-gray-100/10"
                  >
                    {/* Wadah Gambar / Thumbnail */}
                    <div className="aspect-square overflow-hidden relative bg-gray-200">
                      <img
                        src={pub.imageUrl}
                        alt={pub.title[currentLang]}
                        className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                        loading="lazy"
                      />
                    </div>

                    {/* Konten Teks */}
                    <div className="flex flex-col justify-between bg-white p-4 md:p-5 space-y-3 min-h-[220px]">
                      <div className="space-y-2">
                        <p className="text-xs md:text-sm font-medium text-gray-400 font-spartan">
                          {pub.date[currentLang]}
                        </p>
                        <h6 className="font-bold text-base md:text-lg text-[#00528C] line-clamp-2 leading-tight group-hover:text-[#599AC8] transition duration-200 font-spartan">
                          {pub.title[currentLang]}
                        </h6>
                        <p className="leading-relaxed tracking-normal font-normal text-xs md:text-sm text-gray-600 line-clamp-3 w-full break-all font-spartan text-justify">
                          {pub.excerpt[currentLang]}
                        </p>
                      </div>
                    </div>
                  </Link>
                </div>
              ))
            ) : (
              <div className="col-span-full text-center py-12 text-white/80">
                <p className="text-xl font-light font-spartan">{tUi.notFound}</p>
              </div>
            )}
          </div>

        </section>
      </main>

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
            <h4 className="font-bold text-xl text-[#003B6B] tracking-wider uppercase border-b pb-2 font-spartan">
              {tUi.footerContact}
            </h4>
            <div className="space-y-3 text-lg font-medium text-gray-600 font-spartan">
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
            <h4 className="font-bold text-xl text-[#003B6B] tracking-wider uppercase border-b pb-2 font-spartan">
              {tUi.footerAddress}
            </h4>
            <div className="space-y-2 text-base md:text-lg text-gray-600 leading-relaxed font-medium font-spartan">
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
        <div className="bg-white/90 p-2 rounded-md shadow-md border flex items-center space-x-1 backdrop-blur-sm mb-1 scale-90 md:scale-100 transform origin-bottom-right select-none">
          <div className="text-[9px] font-bold text-gray-500 leading-none text-right font-sans">
            OFFICIAL<br/><span className="text-red-600">PARTNER</span>
          </div>
          <div className="font-black text-xs italic tracking-tighter text-blue-800 font-sans">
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
    </>
  );
}