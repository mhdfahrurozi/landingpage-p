"use client";

import React, { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/navbar";
import FraudPopup from "@/components/fraud-popup";
import { Phone, Mail, MessageCircle, ArrowLeft, Calendar } from "lucide-react";
import { Icon } from "@iconify/react";


// Struktur data publikasi yang mendukung multi-bahasa (ID & EN)
const initialPublications = [
  {
    id: 1,
    slug: "pt-prima-synergy-petroleum-indonesia-memperkuat-posisi-sebagai-penyedia-energi-berkualitas",
    date: { ID: "16 Jan 2025", EN: "Jan 16, 2025" },
    title: {
      ID: "PT. Prima Synergy Petroleum Indonesia Memperkuat Posisi Sebagai Penyedia Energi Berkualitas",
      EN: "PT. Prima Synergy Petroleum Indonesia Strengthens Position as Quality Energy Provider"
    },
    content: {
      ID: `PSPINews – PT. Prima Synergy Petroleum Indonesia (PSPI) terus memperkuat posisinya sebagai perusahaan distribusi bahan bakar yang dapat diandalkan dengan offering berbagai produk berkualitas tinggi, termasuk Pertamina Dex, Pertalite, Pertamax, dan Minyak Diesel. <br/><br/> Sebagai agen resmi Pertamina, PSPI memastikan semua produk yang didistribusikan telah melalui uji kontrol kualitas yang ketat sesuai dengan standar nasional. Langkah strategis ini diambil guna memenuhi kebutuhan energi sektor industri, manufaktur, dan transportasi yang kian berkembang pesat di wilayah Sumatera Utara dan sekitarnya.`,
      EN: `PSPINews – PT. Prima Synergy Petroleum Indonesia (PSPI) continues to strengthen its position as a reliable fuel distribution company by offering various high-quality products, including Pertamina Dex, Pertalite, Pertamax, and Diesel Oil. <br/><br/> As an official Pertamina agent, PSPI ensures all distributed products have gone through strict quality control tests in accordance with national standards. This strategic step was taken to meet the energy needs of the rapidly growing industrial, manufacturing, and transportation sectors in North Sumatra and its surroundings.`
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
    content: {
      ID: `PSPINews – PT. Prima Synergy Petroleum Indonesia dengan bangga mengumumkan telah mendapatkan Izin Keselamatan dari Patra Niaga, sebagai bukti komitmen perusahaan terhadap standar keselamatan tertinggi dalam operasional distribusi energi. <br/><br/> Sebagai agen resmi Pertamina, PT. Prima Synergy Petroleum Indonesia tidak hanya menyediakan produk-produk berkualitas tinggi tetapi juga menempatkan aspek Health, Safety, Security, and Environment (HSSE) sebagai prioritas utama dalam setiap lini pengiriman armada tangki.`,
      EN: `PSPINews – PT. Prima Synergy Petroleum Indonesia proudly announces that it has obtained a Safety Permit from Patra Niaga, as evidence of the company's commitment to the highest safety standards in energy distribution operations. <br/><br/> As an official Pertamina agent, PT. Prima Synergy Petroleum Indonesia not only provides high-quality products but also places Health, Safety, Security, and Environment (HSSE) aspects as a top priority in every tank fleet delivery line.`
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
    content: {
      ID: `PSPINews – PT. Prima Synergy Petroleum Indonesia terus memperluas jaringan distribusi produknya ke seluruh Indonesia. Setelah sukses beroperasi di wilayah Sumbagut dan MOR 1 pada Juni 2024, serta Sumbagsel dan Kalimantan, kini perusahaan ini resmi melayani pelanggan di Sulawesi (MOR 7) per September 2024. Perluasan ini diharapkan mampu mempercepat stabilitas pasokan energi industri di luar pulau Jawa.`,
      EN: `PSPINews – PT. Prima Synergy Petroleum Indonesia continues to expand its product distribution network throughout Indonesia. After successfully operating in the Sumbagut and MOR 1 regions in June 2024, as well as Sumbagsel and Kalimantan, the company now officially serves customers in Sulawesi (MOR 7) as of September 2024. This expansion is expected to accelerate the stability of industrial energy supply outside Java island.`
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
    content: {
      ID: `PSPINews – PT. Prima Synergy Petroleum Indonesia, agen resmi Pertamina, memperkenalkan solusi energi inovatif dengan meluncurkan Bahan Bakar Bio Diesel Solar (B40). Produk ini mengandung 40% minyak sawit dan 60% solar diesel, yang dirancang untuk mendukung program pemerintah dalam meningkatkan pasokan energi bersih dan ramah lingkungan serta menekan emisi karbon industri.`,
      EN: `PSPINews – PT. Prima Synergy Petroleum Indonesia, an official Pertamina agent, introduces an innovative energy solution by launching Bio Diesel Fuel (B40). This product contains 40% palm oil and 60% diesel fuel, designed to support the government's program in increasing clean and environment-friendly energy supplies while reducing industrial carbon emissions.`
    },
    imageUrl: "/publication/pub4.jpg"
  }
];

// Dictionary untuk UI Statis Halaman Detail
const uiContent = {
  ID: {
    backBtn: "Kembali ke Daftar Publikasi",
    notFoundTitle: "Publikasi Tidak Ditemukan",
    notFoundBtn: "Kembali ke Publikasi",
    footerContact: "Kontak Kami",
    footerAddress: "Alamat",
  },
  EN: {
    backBtn: "Back to Publications List",
    notFoundTitle: "Publication Not Found",
    notFoundBtn: "Back to Publications",
    footerContact: "Contact Us",
    footerAddress: "Address",
  },
};

export default function PublicationDetailPage() {
  // 1. Ambil preferensi bahasa dari localStorage dengan aman (Mencegah error SSR & Cascading Render)
  const [currentLang, setCurrentLang] = useState<"ID" | "EN">(() => {
    if (typeof window !== "undefined") {
      const savedLang = localStorage.getItem("preferredLang") as "ID" | "EN";
      if (savedLang === "ID" || savedLang === "EN") return savedLang;
    }
    return "ID";
  });

  const params = useParams();
  const router = useRouter();
  
  const currentSlug = params?.slug;

  // 2. Fungsi penukar bahasa yang sekaligus mengupdate localStorage
  const handleLanguageChange = (lang: React.SetStateAction<"ID" | "EN">) => {
    setCurrentLang((prev) => {
      const nextLang = typeof lang === "function" ? lang(prev) : lang;
      localStorage.setItem("preferredLang", nextLang);
      return nextLang;
    });
  };

  const tUi = uiContent[currentLang];

  // Mencari data publikasi berdasarkan slug
  const publication = initialPublications.find((pub) => pub.slug === currentSlug);

  // View state jika data tidak ditemukan
  if (!publication) {
    return (
      <div className="min-h-screen bg-[#00528C] flex flex-col items-center justify-center text-white p-4">
        <h2 className="font-krona-one text-xl md:text-2xl font-bold mb-6 text-center">{tUi.notFoundTitle}</h2>
        <button 
          onClick={() => router.push("/publication")}
          className="bg-[#599AC8] hover:bg-[#4682A9] px-5 py-2.5 rounded-lg text-white font-semibold flex items-center gap-2 transition-all shadow-md"
        >
          <ArrowLeft className="w-4 h-4" /> {tUi.notFoundBtn}
        </button>
      </div>
    );
  }

  return (
    <>
      <FraudPopup />
      {/* 3. Kirimkan fungsi handleLanguageChange ke komponen Navbar */}
      <Navbar currentLang={currentLang} setCurrentLang={handleLanguageChange} />

      {/* Bagian Utama Detail Konten */}
      <main className="bg-slate-50 min-h-screen pt-28 pb-16 md:pt-32 md:pb-32">
        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 bg-white py-8 md:py-12 rounded-xl shadow-md border border-gray-100">
          
          {/* Tombol Kembali */}
          <Link 
            href="/publication" 
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#00528C] hover:text-[#599AC8] mb-6 transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 transform group-hover:-translate-x-1 transition-transform" />
            {tUi.backBtn}
          </Link>

          {/* Judul Artikel (Dinamis berdasarkan Bahasa) */}
          <h1 className="font-spartan text-2xl md:text-4xl font-bold text-gray-900 leading-tight mb-4">
            {publication.title[currentLang]}
          </h1>

          {/* Tanggal Publikasi (Dinamis berdasarkan Bahasa) */}
          <div className="flex items-center gap-2 text-gray-400 text-sm mb-6 pb-4 border-b font-medium">
            <Calendar className="w-4 h-4" />
            <span>{publication.date[currentLang]}</span>
          </div>

          {/* Gambar Utama */}
          <div className="aspect-[16/9] w-full overflow-hidden relative rounded-lg mb-8 bg-gray-100 shadow-inner">
            <img
              src={publication.imageUrl}
              alt={publication.title[currentLang]}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Isi Konten Lengkap (Dinamis berdasarkan Bahasa) */}
          <div 
            className="prose prose-blue max-w-none text-gray-700 leading-relaxed text-base md:text-lg space-y-4 font-normal font-spartan text-justify"
            dangerouslySetInnerHTML={{ __html: publication.content[currentLang] }}
          />

        </article>
      </main>

      {/* ================= FOOTER SECTION ================= */}
      <footer className="relative bg-white text-gray-800 py-16 px-6 md:px-16 lg:px-24 border-t border-gray-100 overflow-hidden">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 relative z-10">
          <div className="hidden md:block md:col-span-4" />
          
          <div className="md:col-span-4 space-y-4">
            <h4 className="font-bold text-xl text-[#003B6B] tracking-wider uppercase border-b pb-2">
              {tUi.footerContact}
            </h4>
            <div className="space-y-3 text-lg font-medium text-gray-600">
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
          
          <div className="md:col-span-4 space-y-4">
            <h4 className="font-bold text-xl text-[#003B6B] tracking-wider uppercase border-b pb-2">
              {tUi.footerAddress}
            </h4>
            <div className="space-y-2 text-base md:text-lg text-gray-600 leading-relaxed font-medium">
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
        <div className="bg-white/90 p-2 rounded-md shadow-md border flex items-center space-x-1 backdrop-blur-sm mb-1 scale-90 md:scale-100 transform origin-bottom-right">
          <div className="text-[9px] font-bold text-gray-500 leading-none text-right">
            OFFICIAL<br/><span className="text-red-600">PARTNER</span>
          </div>
          <div className="font-black text-xs italic tracking-tighter text-blue-800">
            PERTAMINA <span className="text-red-500 text-[10px]">PATRA NIAGA</span>
          </div>
        </div>
        <a
          href="https://wa.me/628116540207"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#25D366] hover:bg-[#20ba5a] text-white p-3 md:p-4 rounded-full shadow-2xl transition-all duration-300 hover:scale-110 flex items-center justify-center group"
        >
          <Icon 
            icon="logos:whatsapp-icon"
            className="h-6 w-6 md:h-7 md:w-7"
            aria-hidden="true"
          />
        </a>
      </div>
    </>
  );
}