"use client";

import Navbar from "@/components/navbar";
import FraudPopup from "@/components/fraud-popup";
import React, { useState } from "react";
import { MessageCircle, Phone, Mail } from "lucide-react";
import { Icon } from "@iconify/react";

export default function PartnershipPage() {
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

  // Kamus Konten Multibahasa
  const content = {
    ID: {
      heroTitle: "PARTNERSHIP",
      heroDesc: <>Kami percaya bahwa kemitraan yang solid adalah kunci keberhasilan. Kami menjalin kerja sama dengan <span className="font-semibold text-white">PT. Prima Artha Adhirajasa</span> sebagai mitra transportasi terpercaya, yang menyediakan berbagai layanan transportir yang handal dan efisien. Dengan pengalaman dan komitmen mereka dalam memastikan pengiriman tepat waktu dan aman, kami dapat menjaga kelancaran operasional serta memenuhi kebutuhan transportir pelanggan dengan lebih baik.</>,
      paymentTitle: "PAYMENT",
      paymentDesc: "Kami juga menyediakan opsi pembayaran yang aman dan nyaman melalui Bank Mandiri, BCA, BRI, dan BNI.",
      customerTitle: <>OUR <br className="hidden md:block"/> LOYAL <br/> CUSTOMERS</>,
      customerMore: "dan lainnya...",
      customerDesc: <>Dengan bangga, kami telah melayani lebih dari 300 perusahaan di Indonesia, seperti <span className="font-bold text-white">ABM Abdi Budi Mulia, KPN Corp, PT. Sumber Tani Agung, dan Bakrie Group.</span></>,
      bannerText: <>WE <br /> CAN <br /> BE YOUR <span className="font-extrabold text-[#00528C]">BEST <br /> PARTNER.</span></>,
      contactTitle: "Kontak Kami",
      addressTitle: "Alamat",
      partnerStatus: "OFFICIAL",
      partnerSub: "PARTNER",
      waAria: "Hubungi kami via WhatsApp",
      cards: [
        "Kualitas Terjamin Resmi Dari Pertamina Patra Niaga",
        "Komitmen terhadap Kepercayaan Pelanggan",
        "Harga Terbaik di Pasar",
        "Pengiriman Cepat & Layanan Pelanggan Responsif",
        "Pembayaran Mudah"
      ]
    },
    EN: {
      heroTitle: "PARTNERSHIP",
      heroDesc: <>We believe that a solid partnership is the key to success. We collaborate with <span className="font-semibold text-white">PT. Prima Artha Adhirajasa</span> as our trusted transportation partner, providing reliable and efficient transport logistics services. With their experience and commitment to ensuring safe, on-time deliveries, we maintain smooth operations and better fulfill our customers logistics needs.</>,
      paymentTitle: "PAYMENT",
      paymentDesc: "We also provide secure and convenient payment options through Bank Mandiri, BCA, BRI, and BNI.",
      customerTitle: <>OUR <br className="hidden md:block"/> LOYAL <br/> CUSTOMERS</>,
      customerMore: "and more...",
      customerDesc: <>We are proud to have served more than 300 companies across Indonesia, including <span className="font-bold text-white">ABM Abdi Budi Mulia, KPN Corp, PT. Sumber Tani Agung, and Bakrie Group.</span></>,
      bannerText: <>WE <br /> CAN <br /> BE YOUR <span className="font-extrabold text-[#00528C]">BEST <br /> PARTNER.</span></>,
      contactTitle: "Contact Us",
      addressTitle: "Address",
      partnerStatus: "OFFICIAL",
      partnerSub: "PARTNER",
      waAria: "Contact us via WhatsApp",
      cards: [
        "Official Guaranteed Quality from Pertamina Patra Niaga",
        "Unwavering Commitment to Customer Trust",
        "Best Competitive Prices in the Market",
        "Fast Delivery & Highly Responsive Customer Service",
        "Flexible & Easy Payment Options"
      ]
    }
  };

  const t = content[currentLang];

  return (
    <main className="bg-slate-50 min-h-screen overflow-x-hidden">

      {/* Peringatan Pop-up otomatis */}
      <FraudPopup />

      {/* Komponen Navigasi Utama */}
      <Navbar currentLang={currentLang} setCurrentLang={setCurrentLang} />
      
      {/* =========================================================================
          SECTION 1: HERO / JUMBOTRON PARTNERSHIP
          ========================================================================= */}
      <header className="flex items-center max-md:bg-[url('/partners/jumbotron-picture.png')] bg-center bg-cover md:bg-[#00528C] min-h-[90vh] md:min-h-screen pt-24 md:pt-32 text-white px-4 sm:px-6 md:px-8">
        <div className="flex flex-col md:flex-row gap-8 md:gap-12 justify-center items-center md:justify-around lg:w-5/6 h-full mx-auto bg-[#00528C]/90 md:bg-transparent p-6 sm:p-10 md:p-0 rounded-2xl md:rounded-none shadow-xl md:shadow-none">
          
          {/* Gambar Jumbotron Kiri (Desktop Only) */}
          <img 
            src="/partners/jumbotron-picture.png" 
            className="hidden md:block h-[50vh] lg:h-[65vh] xl:h-[75vh] object-contain rounded-2xl shadow-lg" 
            alt="Partnership Hero"
          />

          {/* Konten Teks Jumbotron */}
          <div className="w-full md:w-1/2 space-y-6">
            <h2 className="krona-one relative text-left text-3xl lg:text-5xl font-normal tracking-wide text-white">
              {/* Ornamen Dots Kecil di Atas Judul */}
              <img 
                src="/partners/dot-ornamen-jumbotron.svg" 
                className="absolute h-14 right-[-20px] top-[-100%] lg:h-20 lg:right-[-40px] lg:top-[-120%] opacity-80" 
                alt="Decoration"
              /> 
              {t.heroTitle}
            </h2>
            <p className="spartan text-justify leading-relaxed font-normal text-base lg:text-xl text-blue-50/90">
              {t.heroDesc}
            </p>
          </div>

        </div>
      </header>


      {/* =========================================================================
          SECTION 2: PAYMENT SECTION (BANK LOGOS)
          ========================================================================= */}
      <section className="relative py-6 md:py-12 px-6 sm:px-8 md:px-12 bg-white border-gray-100">
        <div className="flex flex-col md:flex-row items-start gap-6 md:gap-12 max-w-6xl mx-auto justify-between text-[#00528C]">
          
          {/* Ornamen Titik Samping */}
          <img src="/partners/full-dots.svg" className="h-10 md:h-24 opacity-80 shrink-0" alt="dots" />
          
          <div className="space-y-6 flex-1 w-full">
            <div className="space-y-3">
              <h2 className="krona-one text-2xl md:text-4xl tracking-wide">{t.paymentTitle}</h2>
              <p className="spartan text-justify leading-relaxed font-normal text-base md:text-xl text-gray-600 max-w-3xl">
                {t.paymentDesc}
              </p>
            </div>

            {/* Grid Logo Bank */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2 max-w-2xl">
              <div className="flex items-center justify-center h-20 md:h-28">
                <img src="/partners/bank-01.webp" alt="Mandiri" className="h-full w-full object-contain" />
              </div>
              <div className="flex items-center justify-center h-20 md:h-28">
                <img src="/partners/bank-02.webp" alt="BCA" className="h-full w-full object-contain" />
              </div>
              <div className="flex items-center justify-center h-20 md:h-28">
                <img src="/partners/bank-03.webp" alt="BNI" className="h-full w-full object-contain" />
              </div>
              <div className="flex items-center justify-center h-20 md:h-28">
                <img src="/partners/bank-04.webp" alt="BRI" className="h-full w-full object-contain" />
              </div>
            </div>
          </div>

        </div>
      </section>


      {/* =========================================================================
          SECTION 3: OUR LOYAL CUSTOMERS GRID MATRIX
          ========================================================================= */}
      <section className="py-12 md:py-20 px-4 sm:px-6 md:px-8">
        <div className="grid md:grid-cols-[1fr_3fr] max-w-6xl mx-auto rounded-2xl overflow-hidden shadow-xl border border-gray-100">
          
          {/* Kolom Judul Kiri */}
          <div className="bg-[url('/partners/customer-bg-1.png')] bg-center bg-cover">
            <div className="w-full h-full flex justify-center items-center bg-[#1579C0]/85 px-8 py-16 md:py-0 text-center md:text-left relative">
              <h2 className="spartan font-bold text-3xl md:text-4xl text-white relative leading-tight z-10">
                {t.customerTitle}
                {/* SVG Dots Overlay */}
                <img 
                  src="data:image/svg+xml,%3csvg%20width='170'%20height='170'%20viewBox='0%200%20170%20170'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3ccircle%20cx='3.90186'%20cy='3.90186'%20r='3.90186'%20fill='white'/%3e%3ccircle%20cx='57.9673'%20cy='3.90186'%20r='3.90186'%20fill='white'/%3e%3ccircle%20cx='112.033'%20cy='3.90186'%20r='3.90186'%20fill='white'/%3e%3ccircle%20cx='166.098'%20cy='3.90186'%20r='3.90186'%20fill='white'/%3e%3ccircle%20cx='3.90186'%20cy='57.9673'%20r='3.90186'%20fill='white'/%3e%3ccircle%20cx='57.9673'%20cy='57.9673'%20r='3.90186'%20fill='white'/%3e%3ccircle%20cx='112.033'%20cy='57.9673'%20r='3.90186'%20fill='white'/%3e%3ccircle%20cx='166.098'%20cy='57.9673'%20r='3.90186'%20fill='white'/%3e%3ccircle%20cx='112.033'%20cy='112.033'%20r='3.90186'%20fill='white'/%3e%3ccircle%20cx='166.098'%20cy='112.033'%20r='3.90186'%20fill='white'/%3e%3ccircle%20cx='112.033'%20cy='166.098'%20r='3.90186'%20fill='white'/%3e%3ccircle%20cx='166.098'%20cy='166.098'%20r='3.90186'%20fill='white'/%3e%3c/svg%3e" 
                  className="absolute top-[-50px] left-1/2 -translate-x-1/2 md:translate-x-0 md:left-6 h-16 opacity-30" 
                  alt="decoration"
                />
              </h2>
            </div>
          </div>

          {/* Kolom Konten Kanan (Terbagi Atas-Bawah) */}
          <div className="grid grid-rows-[auto_auto]">
            
            {/* Bagian Atas: Angka Stat & Logo Partner */}
            <div 
              style={{ backgroundImage: "url('/partners/customer-bg-2.png')" }} 
              className="bg-center bg-cover text-white"
            >
              <div className="w-full h-full bg-[#0061A7]/90 p-6 md:p-8 flex flex-col items-center justify-center space-y-4">
                <h3 className="koulen text-center text-7xl md:text-[120px] text-[#A9D2EE] leading-none tracking-wide">
                  300+
                </h3>
                {/* Fleksibilitas Wadah Logo Pelanggan */}
                <div className="flex flex-wrap gap-6 justify-center items-center w-full pt-2">
                  <img src="/partners/customer-logo-1.Es7S6MRJ.png" className="h-12 md:h-16 object-contain" alt="Customer 1" />
                  <img src="data:image/png;base64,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" className="h-12 md:h-16 object-contain brightness-0 invert" alt="Customer 2" />
                  <img src="/partners/customer-logo-3.CbqxU6Sb.png" className="grayscale h-12 md:h-16 object-contain" alt="Customer 3" />
                  <img src="data:image/png;base64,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" className="h-12 md:h-16 object-contain brightness-0 invert" alt="Customer 4" />
                  <span className="spartan text-base md:text-xl font-semibold opacity-80 tracking-wide">{t.customerMore}</span>
                </div>
              </div>
            </div>

            {/* Bagian Bawah: Penjelasan Teks Deskriptif */}
            <div 
              style={{ backgroundImage: "url('/partners/customer-bg-3.png')" }} 
              className="bg-center bg-cover"
            >
              <div className="bg-[#00487B]/95 w-full h-full flex items-center p-6 md:p-10">
                <p className="spartan font-normal max-w-2xl text-base md:text-xl text-justify text-blue-50 leading-relaxed">
                  {t.customerDesc}
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>


      {/* =========================================================================
          SECTION 4: BIG TYPOGRAPHY BANNER
          ========================================================================= */}
      <section className="py-12 md:py-20 px-4 sm:px-6 md:px-8 max-w-6xl mx-auto">
        <h1 className="spartan font-semibold text-4xl sm:text-6xl md:text-8xl text-[#A9D2EE] leading-tight select-none">
          {t.bannerText}
        </h1>
      </section>


      {/* =========================================================================
          SECTION 5: VALUE PROPOSITION CARDS (5 LAYANAN UTAMA)
          ========================================================================= */}
      <section className="text-white px-2 mb-32">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap content-center justify-center gap-8 sm:gap-0">
            
            {/* Card 1 */}
            <div className="flex flex-col w-28 md:min-w-96 items-center sm:justify-center bg-white text-[#599AC8] rounded-xl gap-5 sm:gap-2">
              <Icon 
                icon="fluent:shield-task-20-filled" 
                className="h-24 w-24 sm:w-32 sm:h-32 md:w-64 md:h-64 shrink-0 mx-auto" 
              />
              <div className="text-center">
                <p className="text-sm sm:text-lg md:text-xl spartan max-w-56 font-semibold left-3">
                  {t.cards[0]}
                </p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="flex flex-col w-28 md:min-w-96 items-center sm:justify-center bg-white text-[#599AC8] rounded-xl gap-5 sm:gap-2">
              <Icon 
                icon="fluent:handshake-16-filled" 
                className="h-24 w-24 sm:w-32 sm:h-32 md:w-64 md:h-64 shrink-0 mx-auto" 
              />
              <div className="text-center">
                <p className="text-sm sm:text-lg md:text-xl spartan max-w-56 font-semibold left-3">
                  {t.cards[1]}
                </p>
              </div>
            </div>

            {/* Card 3 */}
            <div className="flex flex-col w-28 md:min-w-96 items-center sm:justify-center bg-white text-[#599AC8] rounded-xl gap-5 sm:gap-2">
              <Icon 
                icon="hugeicons:tags" 
                className="h-24 w-24 sm:w-32 sm:h-32 md:w-64 md:h-64 shrink-0 mx-auto" 
              />
              <div className="text-center">
                <p className="text-sm sm:text-lg md:text-xl spartan max-w-56 font-semibold left-3">
                  {t.cards[2]}
                </p>
              </div>
            </div>

            {/* Card 4 */}
            <div className="flex flex-col w-28 md:min-w-96 items-center sm:justify-center bg-white text-[#599AC8] rounded-xl gap-5 sm:gap-2">
              <Icon 
                icon="fa-solid:shipping-fast" 
                className="h-24 w-24 sm:w-32 sm:h-32 md:w-64 md:h-64 shrink-0 mx-auto" 
              />
              <div className="text-center">
                <p className="text-sm sm:text-lg md:text-xl spartan max-w-56 font-semibold left-3">
                  {t.cards[3]}
                </p>
              </div>
            </div>

            {/* Card 5 */}
            <div className="flex flex-col w-28 md:min-w-96 items-center sm:justify-center bg-white text-[#599AC8] rounded-xl gap-5 sm:gap-2">
              <Icon 
                icon="mdi:credit-card-check-outline" 
                className="h-24 w-24 sm:w-32 sm:h-32 md:w-64 md:h-64 shrink-0 mx-auto" 
              />
              <div className="text-center">
                <p className="text-sm sm:text-lg md:text-xl spartan max-w-56 font-semibold left-3">
                  {t.cards[4]}
                </p>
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