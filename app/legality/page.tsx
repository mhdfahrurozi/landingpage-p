"use client";

import React, { useState } from "react";
import Navbar from "@/components/navbar";
import FraudPopup from "@/components/fraud-popup";
import { MessageCircle, Phone, Mail } from "lucide-react";

export default function LegalitasPage() {
  // 1. Lazy initialization: Membaca localStorage saat pertama kali render
    const [currentLang, setCurrentLangState] = useState<"ID" | "EN">(() => {
      if (typeof window !== "undefined") {
        const savedLang = localStorage.getItem("preferredLang") as "ID" | "EN";
        if (savedLang === "ID" || savedLang === "EN") {
          return savedLang;
        }
      }
      return "ID";
    });
  
    // 2. Wrapper untuk set state dan menyimpan ke localStorage secara bersamaan
    const setCurrentLang = (lang: React.SetStateAction<"ID" | "EN">) => {
        setCurrentLangState((prev) => {
          const nextLang = typeof lang === "function" ? lang(prev) : lang;
          localStorage.setItem("preferredLang", nextLang);
          return nextLang;
        });
      };

  // Konten Multibahasa
  const content = {
    ID: {
      title: "LEGALITAS",
      subtitle: "KemitRAAN DENGAN PT. PERTAMINA PATRA NIAGA",
      description: "Sebagai agen resmi PT. Pertamina, kami memastikan bahwa bahan bakar Bio Solar B40 yang kami distribusikan memiliki kualitas yang sesuai dengan standar nasional. Dengan jaringan distribusi yang luas dan dukungan dari Pertamina, kami berkomitmen untuk memberikan pelayanan terbaik kepada pelanggan kami di seluruh negeri.",
      imgAltPartner: "Mitra Resmi Pertamina",
      contactTitle: "Kontak Kami",
      addressTitle: "Alamat",
      partnerStatus: "OFFICIAL",
      partnerSub: "PARTNER",
      waAria: "Hubungi kami via WhatsApp",
      documents: {
        npwp: "NPWP",
        siup: "SIUP (OSS)",
        akta: "AKTA PENDIRIAN",
        skKemenkumham: "SK KEMENKUMHAM",
        kepham: "KEPHAM PERUBAHAN ANGGARAN",
        kontrak: "KONTRAK LINTAS REGION",
        simfit: "SIMFIT NO. 055 TAHUN 2025 SUMBAGUT",
        rup: "RUP PANAS BUMI",
      }
    },
    EN: {
      title: "LEGALITY",
      subtitle: "PARTNERSHIP WITH PT. PERTAMINA PATRA NIAGA",
      description: "As an official agent of PT. Pertamina, we ensure that the Bio Solar B40 fuel we distribute meets national quality standards. Supported by a comprehensive distribution network and Pertamina's backing, we are fully committed to delivering exceptional services to our customers nationwide.",
      imgAltPartner: "Official Partner of Pertamina",
      contactTitle: "Contact Us",
      addressTitle: "Address",
      partnerStatus: "OFFICIAL",
      partnerSub: "PARTNER",
      waAria: "Contact us via WhatsApp",
      documents: {
        npwp: "TAX ID (NPWP)",
        siup: "BUSINESS LICENSE (SIUP OSS)",
        akta: "DEED OF INCORPORATION",
        skKemenkumham: "MINISTRY OF LAW AND HUMAN RIGHTS DECREE (SK KEMENKUMHAM)",
        kepham: "AMENDMENT OF ARTICLES OF ASSOCIATION (KEPHAM)",
        kontrak: "CROSS-REGION CONTRACT",
        simfit: "SIMFIT NO. 055 YEAR 2025 SUMBAGUT",
        rup: "GEOTHERMAL RUP",
      }
    }
  };

  const t = content[currentLang];

  return (
    <main className="bg-white min-h-screen">

      {/* Peringatan Pop-up otomatis */}
      <FraudPopup />

      {/* Komponen Navigasi Utama */}
      <Navbar currentLang={currentLang} setCurrentLang={setCurrentLang} />

      {/* Spacer Header Top Bar (Menyesuaikan Tinggi Navbar Anda) */}
      <div className="h-[120px] bg-[#025692]"></div>

      {/* ================= HEADER SECTION ================= */}
      <header className="py-12 md:py-20 max-w-4xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col items-start md:flex-row gap-6 md:gap-10">
          {/* Ornamen Dots SVG */}
          <img 
            src="data:image/svg+xml,%3csvg%20width='170'%20height='170'%20viewBox='0%200%20170%20170'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3ccircle%20cx='3.90186'%20cy='3.90186'%20r='3.90186'%20fill='%2300528C'/%3e%3ccircle%20cx='57.9673'%20cy='3.90186'%20r='3.90186'%20fill='%2300528C'/%3e%3ccircle%20cx='112.033'%20cy='3.90186'%20r='3.90186'%20fill='%2300528C'/%3e%3ccircle%20cx='166.098'%20cy='3.90186'%20r='3.90186'%20fill='%2300528C'/%3e%3ccircle%20cx='3.90186'%20cy='57.9673'%20r='3.90186'%20fill='%2300528C'/%3e%3ccircle%20cx='57.9673'%20cy='57.9673'%20r='3.90186'%20fill='%2300528C'/%3e%3ccircle%20cx='112.033'%20cy='57.9673'%20r='3.90186'%20fill='%2300528C'/%3e%3ccircle%20cx='166.098'%20cy='57.9673'%20r='3.90186'%20fill='%2300528C'/%3e%3ccircle%20cx='3.90186'%20cy='112.033'%20r='3.90186'%20fill='%2300528C'/%3e%3ccircle%20cx='57.9673'%20cy='112.033'%20r='3.90186'%20fill='%2300528C'/%3e%3ccircle%20cx='112.033'%20cy='112.033'%20r='3.90186'%20fill='%2300528C'/%3e%3ccircle%20cx='166.098'%20cy='112.033'%20r='3.90186'%20fill='%2300528C'/%3e%3ccircle%20cx='3.90186'%20cy='166.098'%20r='3.90186'%20fill='%2300528C'/%3e%3ccircle%20cx='57.9673'%20cy='166.098'%20r='3.90186'%20fill='%2300528C'/%3e%3ccircle%20cx='112.033'%20cy='166.098'%20r='3.90186'%20fill='%2300528C'/%3e%3ccircle%20cx='166.098'%20cy='166.098'%20r='3.90186'%20fill='%2300528C'/%3e%3c/svg%3e" 
            alt="dot-decoration" 
            className="w-12 md:w-16 shrink-0 opacity-80"
          />
          
          <div className="space-y-4 flex-1">
            <h1 className="font-koulen text-4xl md:text-6xl text-[#00528C] tracking-wide">
              {t.title}
            </h1>
            <div className="space-y-3">
              <h2 className="font-koulen text-lg md:text-xl text-[#00528C] leading-snug">
                {t.subtitle}
              </h2>
              <p className="font-spartan font-normal text-gray-600 text-sm md:text-base text-justify leading-relaxed">
                {t.description}
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Banner Sertifikat Utama / Kemitraan */}
      <div className="container mx-auto max-w-4xl px-4 sm:px-6 mb-16">
        <div className="bg-white p-3 rounded-2xl">
          <img 
            src="/legals/legal-01.png" 
            alt={t.imgAltPartner} 
            className="w-full h-auto rounded-xl object-contain mx-auto"
          />
        </div>
      </div>


      {/* ================= LEGAL DOCUMENTS LIST ================= */}
      <section className="bg-white py-12 md:py-24 border-t border-gray-100">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 space-y-16 md:space-y-24">
          
          {/* 1. NPWP */}
          <div className="space-y-6">
            <div className="border-b-2 border-[#599AC8] pb-3">
              <h3 className="koulen font-normal text-2xl md:text-4xl text-[#00528C] tracking-wide">
                {t.documents.npwp}
              </h3>
            </div>
            <div className="bg-slate-50 p-3 sm:p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300">
              <img src="/legals/1756917903492-npwp.png" alt="NPWP PT Prima Synergy" className="w-full h-auto object-contain mx-auto rounded-lg" />
            </div>
          </div>

          {/* 2. SIUP (OSS) */}
          <div className="space-y-6">
            <div className="border-b-2 border-[#599AC8] pb-3">
              <h3 className="koulen font-normal text-2xl md:text-4xl text-[#00528C] tracking-wide">
                {t.documents.siup}
              </h3>
            </div>
            <div className="bg-slate-50 p-3 sm:p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300">
              <img src="/legals/1756917926608-siup.png" alt="SIUP OSS" className="w-full h-auto object-contain mx-auto rounded-lg" />
            </div>
          </div>

          {/* 3. AKTA PENDIRIAN */}
          <div className="space-y-6">
            <div className="border-b-2 border-[#599AC8] pb-3">
              <h3 className="koulen font-normal text-2xl md:text-4xl text-[#00528C] tracking-wide">
                {t.documents.akta}
              </h3>
            </div>
            <div className="bg-slate-50 p-3 sm:p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300">
              <img src="/legals/1756917975601-akta-pendirian.png" alt="Akta Pendirian" className="w-full h-auto object-contain mx-auto rounded-lg" />
            </div>
          </div>

          {/* 4. SK KEMENKUMHAM */}
          <div className="space-y-6">
            <div className="border-b-2 border-[#599AC8] pb-3">
              <h3 className="koulen font-normal text-2xl md:text-4xl text-[#00528C] tracking-wide">
                {t.documents.skKemenkumham}
              </h3>
            </div>
            <div className="bg-slate-50 p-3 sm:p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300">
              <img src="/legals/1756918000501-sk-kemenkumham.png" alt="SK Kemenkumham" className="w-full h-auto object-contain mx-auto rounded-lg" />
            </div>
          </div>

          {/* 5. KEPHAM PERUBAHAN ANGGARAN */}
          <div className="space-y-6">
            <div className="border-b-2 border-[#599AC8] pb-3">
              <h3 className="koulen font-normal text-2xl md:text-4xl text-[#00528C] tracking-wide">
                {t.documents.kepham}
              </h3>
            </div>
            <div className="bg-slate-50 p-3 sm:p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300">
              <img src="/legals/1756918026116-kepham.png" alt="KEPHAM Perubahan Anggaran" className="w-full h-auto object-contain mx-auto rounded-lg" />
            </div>
          </div>

          {/* 6. KONTRAK LINTAS REGION */}
          <div className="space-y-6">
            <div className="border-b-2 border-[#599AC8] pb-3">
              <h3 className="koulen font-normal text-2xl md:text-4xl text-[#00528C] tracking-wide">
                {t.documents.kontrak}
              </h3>
            </div>
            <div className="bg-slate-50 p-3 sm:p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300">
              <img src="/legals/1756918049184-kontrak-lintas-region.png" alt="Kontrak Lintas Region" className="w-full h-auto object-contain mx-auto rounded-lg" />
            </div>
          </div>

          {/* 7. SIMFIT NO. 055 TAHUN 2025 SUMBAGUT */}
          <div className="space-y-6">
            <div className="border-b-2 border-[#599AC8] pb-3">
              <h3 className="koulen font-normal text-2xl md:text-4xl text-[#00528C] tracking-wide">
                {t.documents.simfit}
              </h3>
            </div>
            <div className="bg-slate-50 p-3 sm:p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300">
              <img src="/legals/1756918084965-simfit.png" alt="SIMFIT Sumbagut" className="w-full h-auto object-contain mx-auto rounded-lg" />
            </div>
          </div>

          {/* 8. RUP PANAS BUMI */}
          <div className="space-y-6">
            <div className="border-b-2 border-[#599AC8] pb-3">
              <h3 className="koulen font-normal text-2xl md:text-4xl text-[#00528C] tracking-wide">
                {t.documents.rup}
              </h3>
            </div>
            <div className="bg-white p-2 border border-gray-200 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300">
              <img src="/legals/1759174324482-59B28989-0BF5-40F9-A207-22735AFB0373.jpeg" alt="RUP Panas Bumi" className="w-full h-auto object-contain mx-auto rounded-xl" />
            </div>
          </div>

          {/* 9. ISO 9001:2015 */}
          <div className="space-y-6">
            <div className="border-b-2 border-[#599AC8] pb-3">
              <h3 className="koulen font-normal text-2xl md:text-4xl text-[#00528C] tracking-wide">
                ISO 9001:2015
              </h3>
            </div>
            <div className="bg-white p-2 border border-gray-200 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300">
              <img src="/legals/1759174433327-F30B7A35-AAF4-4BDE-9770-21EB4B6F6EED.jpeg" alt="ISO 9001:2015" className="w-full h-auto object-contain mx-auto rounded-xl" />
            </div>
          </div>

          {/* 10. ISO 45001:2018 */}
          <div className="space-y-6">
            <div className="border-b-2 border-[#599AC8] pb-3">
              <h3 className="koulen font-normal text-2xl md:text-4xl text-[#00528C] tracking-wide">
                ISO 45001:2018
              </h3>
            </div>
            <div className="bg-white p-2 border border-gray-200 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300">
              <img src="/legals/1759174481600-C8086D93-D45E-42E5-898B-7DE352DBCCCB.jpeg" alt="ISO 45001:2018" className="w-full h-auto object-contain mx-auto rounded-xl" />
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
            <h4 className="font-bold text-xl text-[#003B6B] tracking-wider uppercase border-b pb-2">
              {t.contactTitle}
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

          {/* Alamat */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="font-bold text-xl text-[#003B6B] tracking-wider uppercase border-b pb-2">
              {t.addressTitle}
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
        {/* Logo Pertamina Rekanan */}
        <div className="bg-white/90 p-2 rounded-md shadow-md border flex items-center space-x-1 backdrop-blur-sm mb-1 scale-90 md:scale-100 transform origin-bottom-right">
          <div className="text-[9px] font-bold text-gray-500 leading-none text-right">
            {t.partnerStatus}<br/><span className="text-red-600">{t.partnerSub}</span>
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
          aria-label={t.waAria}
        >
          <MessageCircle className="w-6 h-6 md:w-7 h-7 fill-white text-[#25D366]" />
        </a>
      </div>
    </main>
  );
}