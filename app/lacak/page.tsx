"use client";

import React, { useState } from "react";
import Navbar from "@/components/navbar"; // Sesuaikan path jika berbeda
import FraudPopup from "@/components/fraud-popup"; // Sesuaikan path jika berbeda
import { Icon } from "@iconify/react"; // Menggunakan komponen Iconify React yang aman
import { MessageCircle, Phone, Mail } from "lucide-react";

export default function TrackingPage() {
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
  

  const [trackingCode, setTrackingCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  // Handler fungsi ketika tombol LACAK ditekan
  const handleTracking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackingCode.trim()) return;

    setLoading(true);
    setHasSearched(true);

    // Simulasi loading progress / API call sementara
    setTimeout(() => {
      setLoading(false);
    }, 1200);
  };

  return (
    <>
      <FraudPopup />
      <Navbar currentLang={currentLang} setCurrentLang={setCurrentLang} />

      {/* Bagian Utama dengan Latar Belakang Oranye */}
      <main className="bg-[#00528C] min-h-screen pt-28 pb-16 md:pt-32 md:pb-32 flex flex-col justify-center">
        <div className="max-w-4xl px-4 mx-auto w-full py-12">
          
          {/* Card Box Form Pencarian */}
          <div className="mb-12 bg-white/5 backdrop-blur-sm p-6 md:p-10 rounded-2xl border border-white/10 shadow-lg">
            <h2 className="text-xl md:text-3xl font-bold text-center mb-6 text-white uppercase tracking-wider font-sans">
              Informasi Pesanan
            </h2>
            
            <form onSubmit={handleTracking} className="flex flex-col items-center space-y-4 max-w-xl mx-auto">
              {/* Input Kode Pengiriman */}
              <input
                type="text"
                value={trackingCode}
                onChange={(e) => setTrackingCode(e.target.value)}
                className="border border-white/20 bg-white h-12 w-full px-4 outline-none focus:ring-2 focus:ring-[#599AC8] transition duration-200 placeholder:text-[#599AC8]/70 text-[#599AC8] font-medium text-lg rounded-md shadow-inner"
                placeholder="Input Kode Pengiriman"
                required
              />
              
              {/* Tombol Lacak */}
              <button
                type="submit"
                disabled={loading}
                className="bg-[#599AC8] hover:bg-[#467fa8] disabled:bg-[#599AC8]/60 transition duration-200 py-3 px-8 text-white font-semibold flex items-center justify-center gap-2 w-full sm:w-auto rounded-md shadow-md tracking-wide"
              >
                {loading ? (
                  <>
                    {/* Efek Spinner Loading */}
                    <Icon icon="mdi:loading" className="animate-spin h-5 w-5" />
                    MEMPROSES...
                  </>
                ) : (
                  <>
                    <Icon icon="fluent:search-info-24-regular" className="h-5 w-5" />
                    LACAK
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Area Tampilan Hasil Pelacakan (Statis/Kondisional) */}
          {hasSearched && !loading && (
            <div className="bg-white rounded-2xl p-6 md:p-8 shadow-xl max-w-2xl mx-auto border border-gray-100 animate-fadeIn">
              <div className="flex items-center justify-between border-b pb-4 mb-4">
                <div>
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">No. Resi / Kode</p>
                  <p className="text-lg font-bold text-gray-800">{trackingCode.toUpperCase()}</p>
                </div>
                <span className="bg-emerald-100 text-emerald-700 text-xs px-3 py-1 rounded-full font-bold uppercase">
                  Dalam Perjalanan
                </span>
              </div>

              {/* Garis Alur Pengiriman (Timeline) */}
              <div className="relative border-l-2 border-gray-200 ml-3 space-y-6 py-2">
                {/* Status 1 */}
                <div className="relative pl-6">
                  <div className="absolute -left-[7px] top-1 bg-[#599AC8] h-3 w-3 rounded-full ring-4 ring-[#599AC8]/20"></div>
                  <p className="text-xs font-medium text-gray-400">27 Mei 2026 - 10:30 WIB</p>
                  <p className="text-sm font-semibold text-gray-700">Pesanan sedang dikirim oleh armada tangki menuju lokasi tujuan.</p>
                </div>
                {/* Status 2 */}
                <div className="relative pl-6">
                  <div className="absolute -left-[7px] top-1 bg-gray-300 h-3 w-3 rounded-full"></div>
                  <p className="text-xs font-medium text-gray-400">26 Mei 2026 - 16:45 WIB</p>
                  <p className="text-sm font-normal text-gray-500">Izin Keselamatan tervalidasi, produk selesai dimuat di Supply Point.</p>
                </div>
                {/* Status 3 */}
                <div className="relative pl-6">
                  <div className="absolute -left-[7px] top-1 bg-gray-300 h-3 w-3 rounded-full"></div>
                  <p className="text-xs font-medium text-gray-400">26 Mei 2026 - 11:00 WIB</p>
                  <p className="text-sm font-normal text-gray-500">Pembayaran terverifikasi. Pesanan diproses ke antrean distribusi.</p>
                </div>
              </div>
            </div>
          )}

        </div>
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
            <h4 className="font-bold text-xl text-[#003B6B] tracking-wider uppercase border-b pb-2">
              Kontak Kami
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
              Alamat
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

    </>
  );
}