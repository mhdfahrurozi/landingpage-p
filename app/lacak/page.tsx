"use client";

import React, { useState } from "react";
import Navbar from "@/components/navbar";
import FraudPopup from "@/components/fraud-popup";
import { Icon } from "@iconify/react";
import { Phone, Mail } from "lucide-react";

export default function TrackingPage() {
  const [currentLang, setCurrentLangState] = useState<"ID" | "EN">(() => {
    if (typeof window !== "undefined") {
      const savedLang = localStorage.getItem("preferredLang") as "ID" | "EN";
      return savedLang === "ID" || savedLang === "EN" ? savedLang : "ID";
    }
    return "ID";
  });

  const setCurrentLang = (lang: React.SetStateAction<"ID" | "EN">) => {
    setCurrentLangState((prev) => {
      const nextLang = typeof lang === "function" ? lang(prev) : lang;
      localStorage.setItem("preferredLang", nextLang);
      return nextLang;
    });
  };

  // Kamus Konten Multibahasa
  const t = {
    ID: {
      title: "Informasi Pesanan",
      placeholder: "Input Kode Pengiriman",
      button: "LACAK",
      loading: "MEMPROSES...",
      resiLabel: "No. Resi / Kode",
      partnerSub: "PARTNER",
      partnerStatus: "OFFICIAL",
      status: "Dalam Perjalanan",
      timeline: [
        { date: "27 Mei 2026 - 10:30 WIB", desc: "Pesanan sedang dikirim oleh armada tangki menuju lokasi tujuan." },
        { date: "26 Mei 2026 - 16:45 WIB", desc: "Izin Keselamatan tervalidasi, produk selesai dimuat di Supply Point." },
        { date: "26 Mei 2026 - 11:00 WIB", desc: "Pembayaran terverifikasi. Pesanan diproses ke antrean distribusi." }
      ],
      contactTitle: "Kontak Kami",
      addressTitle: "Alamat"
    },
    EN: {
      title: "Order Information",
      placeholder: "Input Tracking Code",
      button: "TRACK",
      loading: "PROCESSING...",
      resiLabel: "Tracking Number / Code",
      status: "In Transit",
      timeline: [
        { date: "May 27, 2026 - 10:30 WIB", desc: "Order is being delivered by tanker fleet to the destination." },
        { date: "May 26, 2026 - 16:45 WIB", desc: "Safety permit validated, product loading completed at Supply Point." },
        { date: "May 26, 2026 - 11:00 WIB", desc: "Payment verified. Order processed to the distribution queue." }
      ],
      contactTitle: "Contact Us",
      addressTitle: "Address"
    }
  }[currentLang];

  const [trackingCode, setTrackingCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const handleTracking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackingCode.trim()) return;
    setLoading(true);
    setHasSearched(true);
    setTimeout(() => { setLoading(false); }, 1200);
  };

  return (
    <>
      <FraudPopup />
      <Navbar currentLang={currentLang} setCurrentLang={setCurrentLang} />

      <main className="bg-[#00528C] min-h-screen pt-28 pb-16 md:pt-32 md:pb-32 flex flex-col justify-center">
        <div className="max-w-4xl px-4 mx-auto w-full py-12">
          
          <div className="mb-12 bg-white/5 backdrop-blur-sm p-6 md:p-10 rounded-2xl border border-white/10 shadow-lg">
            <h2 className="text-xl md:text-3xl font-bold text-center mb-6 text-white uppercase tracking-wider font-sans">
              {t.title}
            </h2>
            
            <form onSubmit={handleTracking} className="flex flex-col items-center space-y-4 max-w-xl mx-auto">
              <input
                type="text"
                value={trackingCode}
                onChange={(e) => setTrackingCode(e.target.value)}
                className="border border-white/20 bg-white h-12 w-full px-4 outline-none focus:ring-2 focus:ring-[#599AC8] transition duration-200 placeholder:text-[#599AC8]/70 text-[#599AC8] font-medium text-lg rounded-md shadow-inner"
                placeholder={t.placeholder}
                required
              />
              
              <button
                type="submit"
                disabled={loading}
                className="bg-[#599AC8] hover:bg-[#467fa8] disabled:bg-[#599AC8]/60 transition duration-200 py-3 px-8 text-white font-semibold flex items-center justify-center gap-2 w-full sm:w-auto rounded-md shadow-md tracking-wide"
              >
                {loading ? (
                  <><Icon icon="mdi:loading" className="animate-spin h-5 w-5" /> {t.loading}</>
                ) : (
                  <><Icon icon="fluent:search-info-24-regular" className="h-5 w-5" /> {t.button}</>
                )}
              </button>
            </form>
          </div>

          {hasSearched && !loading && (
            <div className="bg-white rounded-2xl p-6 md:p-8 shadow-xl max-w-2xl mx-auto border border-gray-100 animate-fadeIn">
              <div className="flex items-center justify-between border-b pb-4 mb-4">
                <div>
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">{t.resiLabel}</p>
                  <p className="text-lg font-bold text-gray-800">{trackingCode.toUpperCase()}</p>
                </div>
                <span className="bg-emerald-100 text-emerald-700 text-xs px-3 py-1 rounded-full font-bold uppercase">
                  {t.status}
                </span>
              </div>

              <div className="relative border-l-2 border-gray-200 ml-3 space-y-6 py-2">
                {t.timeline.map((item, index) => (
                  <div key={index} className="relative pl-6">
                    <div className={`absolute -left-[7px] top-1 h-3 w-3 rounded-full ${index === 0 ? "bg-[#599AC8] ring-4 ring-[#599AC8]/20" : "bg-gray-300"}`}></div>
                    <p className="text-xs font-medium text-gray-400">{item.date}</p>
                    <p className={`text-sm ${index === 0 ? "font-semibold text-gray-700" : "font-normal text-gray-500"}`}>{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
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
                <Icon 
                  icon="logos:whatsapp-icon"
                  className="h-12 w-12 md:h-16 md:w-16"
                  aria-hidden="true"
                />
              </div>
      </main>
    </>
  );
}