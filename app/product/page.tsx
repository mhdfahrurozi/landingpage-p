"use client";

import React from "react";
import Image from "next/image";
import FraudPopup from "@/components/fraud-popup";
import Navbar from "@/components/navbar";
import { MessageCircle, Phone, Mail } from "lucide-react";

export default function ProdukPage() {
  return (
    <main className="bg-white min-h-screen">
      {/* Peringatan Pop-up otomatis */}
      <FraudPopup />

      {/* Komponen Navigasi Utama */}
      <Navbar />

      {/* ================= HERO / JUMBOTRON SECTION ================= */}
      <section className="relative bg-[url('/product/bg-jumbotron.png')] bg-cover bg-bottom h-[60vh] md:h-[80vh] overflow-hidden">
        {/* Lapisan Gradasi Biru Jumbotron */}
        <div className="absolute inset-0 z-10  mix-blend-multiply pointer-events-none" />

        <div className="flex items-end h-full w-full relative z-20">
          <div className="relative w-full h-2/5">
            {/* Truk dan Teks Judul */}
            <div className="absolute left-[-280px] flex justify-center items-center bottom-[-90px]">
              <img 
                src="/product/truck.png" 
                alt="truck" 
                className="w-[530px] md:w-[650px] lg:w-[900px] object-contain"
              />
              <h1 className="font-koulen max-[540px]:text-[70px] min-[540px]:text-[100px] md:text-[100px] lg:text-[195px] leading-[0.8] text-white max-w-72 sm:max-w-96 bg-transparent border-0 ml-[-115px] mt-[20px] md:ml-[-140px] md:mt-[50px] lg:ml-[-193px] lg:mt-[70px] select-none tracking-wider"> 
                PRODUK KAMI 
              </h1>
            </div>
          </div>
        </div>
        
        {/* Gradasi bawah menyatu ke section selanjutnya */}
        <div className="absolute inset-x-0 bottom-0 h-2/6 z-20 bg-gradient-to-t from-[#00528C] via-[#00528C]/40 to-transparent pointer-events-none" />
      </section>


      {/* ================= KOMITMEN & PROPORSI PRODUK ================= */}
      <section className="relative mx-container px-6 py-12 md:py-20 mt-4 md:mt-6">
        <div className="flex flex-col md:mx-28 xl:mx-0 xl:flex-row gap-10 md:gap-16 justify-between">
          {/* Ornamen Titik Samping */}
          <div className="hidden sm:block">
            <img src="/product/full-dots.svg" className="w-20 md:w-24 shrink-0" alt="" />
          </div>

          <div className="max-w-[1000px] w-full space-y-12">
            {/* Gambar Alur SOP Pengiriman */}
            <div className="max-w-2xl mx-auto border border-gray-100 rounded-xl shadow-sm p-2 bg-white">
              <img className="h-full w-full object-contain rounded-lg" src="/product/sop-pengiriman.png" alt="SOP Pengiriman" />
            </div>

            {/* Blok Teks Komitmen */}
            <div className="space-y-6">
              <h2 className="font-krona-one text-2xl md:text-3xl text-[#00528C]">Kami Berkomitmen</h2>
              <p className="font-spartan font-normal text-lg md:text-xl md:leading-relaxed text-justify text-gray-700">
                untuk mendukung program Kementerian Energi dan Sumber Daya Mineral dalam meningkatkan pasokan energi bersih secara berkelanjutan.
              </p>
            </div>

            {/* Banner Ilustrasi Tengah */}
            <div className="w-full overflow-hidden rounded-xl shadow-md">
              <img src="/product/bg-komitmen.png" className="w-full object-cover hover:scale-105 transition-transform duration-500" alt="Komitmen" />
            </div>

            {/* Penjelasan Produk B40 */}
            <div className="space-y-8">
              <p className="font-spartan font-normal text-lg md:text-xl md:leading-relaxed text-justify text-gray-700">
                Sebagai bagian dari inisiatif ini, kami memperkenalkan <span className="font-semibold text-[#00528C]">Bio Diesel Solar B40</span>, yang terdiri dari <span className="font-semibold text-[#00528C]">40% minyak sawit (FAME) dan 60% solar diesel (Fosil)</span> sebagai solusi untuk mendukung penggunaan energi yang lebih ramah lingkungan.
              </p>
              
              {/* Lingkaran Persentase Proporsi Komposisi (Biru & Abu-Abu) */}
              <div className="flex items-center justify-center space-x-6 md:space-x-12 pt-4">
                {/* 40% FAME */}
                <div className="flex flex-col items-center space-y-4">
                  <div className="border border-gray-400 border-dashed rounded-full p-1.5">
                    <div className="border border-gray-300 rounded-full flex items-center justify-center w-[120px] h-[120px] md:w-[220px] md:h-[220px] bg-gray-50/50">
                      <span className="font-koulen text-5xl md:text-7xl font-medium text-[#00528C]">40</span>
                      <span className="font-koulen text-xl md:text-3xl font-medium text-gray-400">%</span>
                    </div>
                  </div>
                  <h5 className="font-spartan text-base md:text-xl font-bold text-[#00528C] tracking-wide"> MINYAK SAWIT </h5>
                </div>

                {/* 60% SOLAR (Utama - Biru) */}
                <div className="flex flex-col items-center space-y-4">
                  <div className="border border-[#00528C] border-dashed rounded-full p-1.5">
                    <div className="border border-[#00528C] rounded-full flex items-center justify-center w-[150px] h-[150px] md:w-[260px] md:h-[260px] bg-blue-50/30 shadow-inner">
                      <span className="font-koulen text-7xl md:text-9xl font-medium text-[#00528C]">60</span>
                      <span className="font-koulen text-2xl md:text-4xl font-medium text-[#00528C]">%</span>
                    </div>
                  </div>
                  <h5 className="font-spartan text-lg md:text-2xl font-bold text-[#00528C] tracking-wide"> SOLAR DIESEL </h5>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* ================= TABEL HARGA PRODUK (TEMA BIRU) ================= */}
      <section className="bg-[#00528C] px-2 py-12 md:py-20">
        <div className="mx-container pb-6 space-y-6 md:space-y-10">
          <div>
            <h2 className="px-6 font-koulen font-normal text-4xl md:text-5xl text-white tracking-wide"> HARGA PRODUK </h2>
          </div>
          
          <div className="border-[#006cb8] border-2 rounded-2xl overflow-hidden shadow-2xl bg-white">
            <div className="overflow-auto">
              <table className="w-full text-xs md:text-base border-collapse">
                <thead>
                  <tr className="bg-[#003d6b] text-white border-b border-[#006cb8]">
                    <th colSpan={2} className="px-6 py-4 text-left font-semibold tracking-wider border-r border-[#006cb8]/30">JENIS PRODUK</th>
                    <th className="px-6 py-4 text-center font-semibold tracking-wider border-r border-[#006cb8]/30">WIL <br/> HARGA 1</th>
                    <th className="px-6 py-4 text-center font-semibold tracking-wider border-r border-[#006cb8]/30">WIL <br/> HARGA 2</th>
                    <th className="px-6 py-4 text-center font-semibold tracking-wider border-r border-[#006cb8]/30">WIL <br/> HARGA 3</th>
                    <th className="px-6 py-4 text-center font-semibold tracking-wider">WIL <br/> HARGA 4</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#006cb8]/20">
                  {/* Baris 1: Light Blue Row */}
                  <tr className="bg-blue-50/40 hover:bg-blue-50 transition-colors">
                    <td className="px-6 py-4 font-semibold text-gray-800 border-r border-[#006cb8]/20">Bio Solar B40</td>
                    <td className="px-6 py-4 text-center text-xs text-gray-500 border-r border-[#006cb8]/20"><span className="font-medium text-gray-700">IDR/kl</span><br/><span>USD/kl</span></td>
                    <td className="px-6 py-4 text-center border-r border-[#006cb8]/20"><span className="font-semibold text-[#00528C]">Rp 21.350</span><br/><span className="text-sm text-gray-500">$1.28</span></td>
                    <td className="px-6 py-4 text-center border-r border-[#006cb8]/20"><span className="font-semibold text-[#00528C]">Rp 21.350</span><br/><span className="text-sm text-gray-500">$1.28</span></td>
                    <td className="px-6 py-4 text-center border-r border-[#006cb8]/20"><span className="font-semibold text-[#00528C]">Rp 21.450</span><br/><span className="text-sm text-gray-500">$1.29</span></td>
                    <td className="px-6 py-4 text-center"><span className="font-semibold text-[#00528C]">Rp 21.600</span><br/><span className="text-sm text-gray-500">$1.30</span></td>
                  </tr>
                  {/* Baris 2: White Row */}
                  <tr className="bg-white hover:bg-blue-50 transition-colors">
                    <td className="px-6 py-4 font-semibold text-gray-800 border-r border-[#006cb8]/20">MFO Low Sulphur*</td>
                    <td className="px-6 py-4 text-center text-xs text-gray-500 border-r border-[#006cb8]/20"><span className="font-medium text-gray-700">IDR/kl</span><br/><span>USD/kl</span></td>
                    <td className="px-6 py-4 text-center border-r border-[#006cb8]/20"><span className="font-semibold text-[#00528C]">Rp 16.150</span><br/><span className="text-sm text-gray-500">$0.97</span></td>
                    <td className="px-6 py-4 text-center border-r border-[#006cb8]/20"><span className="font-semibold text-[#00528C]">Rp 16.150</span><br/><span className="text-sm text-gray-500">$0.97</span></td>
                    <td className="px-6 py-4 text-center border-r border-[#006cb8]/20"><span className="font-semibold text-[#00528C]">Rp 16.150</span><br/><span className="text-sm text-gray-500">$0.97</span></td>
                    <td className="px-6 py-4 text-center"><span className="font-semibold text-[#00528C]">Rp 16.150</span><br/><span className="text-sm text-gray-500">$0.97</span></td>
                  </tr>
                  {/* Baris 3: Light Blue Row */}
                  <tr className="bg-blue-50/40 hover:bg-blue-50 transition-colors">
                    <td className="px-6 py-4 font-semibold text-gray-800 border-r border-[#006cb8]/20">MFO High Sulphur 180 Cst</td>
                    <td className="px-6 py-4 text-center text-xs text-gray-500 border-r border-[#006cb8]/20"><span className="font-medium text-gray-700">IDR/kl</span><br/><span>USD/kl</span></td>
                    <td className="px-6 py-4 text-center border-r border-[#006cb8]/20"><span className="font-semibold text-[#00528C]">Rp 13.650</span><br/><span className="text-sm text-gray-500">$0.82</span></td>
                    <td className="px-6 py-4 text-center border-r border-[#006cb8]/20"><span className="font-semibold text-[#00528C]">Rp 13.750</span><br/><span className="text-sm text-gray-500">$0.83</span></td>
                    <td className="px-6 py-4 text-center border-r border-[#006cb8]/20"><span className="font-semibold text-[#00528C]">Rp 13.850</span><br/><span className="text-sm text-gray-500">$0.83</span></td>
                    <td className="px-6 py-4 text-center"><span className="font-semibold text-[#00528C]">Rp 14.000</span><br/><span className="text-sm text-gray-500">$0.84</span></td>
                  </tr>
                  {/* Baris 4: White Row */}
                  <tr className="bg-white hover:bg-blue-50 transition-colors">
                    <td className="px-6 py-4 font-semibold text-gray-800 border-r border-[#006cb8]/20">Dexlite</td>
                    <td className="px-6 py-4 text-center text-xs text-gray-500 border-r border-[#006cb8]/20"><span className="font-medium text-gray-700">IDR/kl</span><br/><span>USD/kl</span></td>
                    <td className="px-6 py-4 text-center border-r border-[#006cb8]/20"><span className="font-semibold text-[#00528C]">Rp 21.450</span><br/><span className="text-sm text-gray-500">$1.29</span></td>
                    <td className="px-6 py-4 text-center border-r border-[#006cb8]/20"><span className="font-semibold text-[#00528C]">Rp 21.450</span><br/><span className="text-sm text-gray-500">$1.29</span></td>
                    <td className="px-6 py-4 text-center border-r border-[#006cb8]/20"><span className="font-semibold text-[#00528C]">Rp 21.550</span><br/><span className="text-sm text-gray-500">$1.30</span></td>
                    <td className="px-6 py-4 text-center"><span className="font-semibold text-[#00528C]">Rp 21.700</span><br/><span className="text-sm text-gray-500">$1.30</span></td>
                  </tr>
                  {/* Baris 5: Light Blue Row */}
                  <tr className="bg-blue-50/40 hover:bg-blue-50 transition-colors">
                    <td className="px-6 py-4 font-semibold text-gray-800 border-r border-[#006cb8]/20">Pertalite</td>
                    <td className="px-6 py-4 text-center text-xs text-gray-500 border-r border-[#006cb8]/20"><span className="font-medium text-gray-700">IDR/kl</span><br/><span>USD/kl</span></td>
                    <td className="px-6 py-4 text-center border-r border-[#006cb8]/20"><span className="font-semibold text-[#00528C]">Rp 13.750</span><br/><span className="text-sm text-gray-500">$0.83</span></td>
                    <td className="px-6 py-4 text-center border-r border-[#006cb8]/20"><span className="font-semibold text-[#00528C]">Rp 13.850</span><br/><span className="text-sm text-gray-500">$0.83</span></td>
                    <td className="px-6 py-4 text-center border-r border-[#006cb8]/20"><span className="font-semibold text-[#00528C]">Rp 13.950</span><br/><span className="text-sm text-gray-500">$0.84</span></td>
                    <td className="px-6 py-4 text-center"><span className="font-semibold text-[#00528C]">Rp 14.100</span><br/><span className="text-sm text-gray-500">$0.85</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>


      {/* ================= SECTION CTA / CONTACT US ================= */}
      <section className="w-full px-6 sm:px-16 py-16 md:px-32 md:py-24 bg-[#003d6b] text-center relative overflow-hidden">
        <div className="text-white space-y-4 mb-10 sm:mb-14 relative z-10">
          <h2 className="krona-one text-xl sm:text-2xl md:text-3xl tracking-wide">
            HUBUNGI KAMI UNTUK HARGA TERBAIK
          </h2>
          <p className="spartan font-normal text-base md:text-lg opacity-90 max-w-2xl mx-auto">
            Kami akan memberikan penawaran harga terbaik yang kompetitif untuk produk pilihan operasional industri Anda.
          </p>
        </div>
        
        {/* Tombol CTA Dengan Tema Biru Terang Solid Kontras */}
        <a 
          href="https://wa.me/6282278831282" 
          rel="noopener noreferrer" 
          target="_blank" 
          className="krona-one inline-block text-white text-base md:text-xl px-12 py-4 md:px-20 md:py-5 bg-[#0072bc] hover:bg-[#00528C] transition-all rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 duration-200 tracking-wider"
        > 
          KONTAK KAMI 
        </a>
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
    </main>
  );
}