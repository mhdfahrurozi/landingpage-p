"use client";

import React, { useState } from "react";
import Image from "next/image";
import Navbar from "@/components/navbar";
import FraudPopup from "@/components/fraud-popup";
import { MessageCircle, Phone, Mail } from "lucide-react";

// Import font pendukung dari Next.js Google Fonts
import { Koulen, Krona_One } from "next/font/google";

const koulen = Koulen({ weight: "400", subsets: ["latin"] });
const kronaOne = Krona_One({ weight: "400", subsets: ["latin"] });

export default function AboutUsPage() {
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

  return (
    <main className="relative min-h-screen bg-white overflow-x-hidden font-sans">
      {/* Peringatan Pop-up otomatis */}
      <FraudPopup />

      {/* Komponen Navigasi Utama */}
      <Navbar currentLang={currentLang} setCurrentLang={setCurrentLang} />

      {/* ================= HERO / JUMBOTRON SECTION ================= */}
      <section className="relative bg-[url('/about/bg-jumbotron.png')] bg-cover bg-center xl:bg-left-bottom h-[60vh] md:h-[90vh]">
        {/* Navbar Container Space Overlay Helper */}
        <div className="absolute inset-0 z-10 bg-[#003B6B]/75 pointer-events-none" />

        <div className="relative mx-3 sm:mx-12 2xl:mx-auto min-[1530px]:mx-container lg:pb-28 min-[1600px]:pb-44 z-20 text-white w-full h-full grid lg:grid-cols-2 items-end">
          <div className="mb-[-100px] md:mb-0 pb-12 lg:pb-0">
            <div>
              <h1 className={`${koulen.className} text-5xl sm:text-6xl md:text-8xl z-20`}>
                {currentLang === "EN" ? "ABOUT US" : "TENTANG KAMI"}
              </h1>
            </div>
          </div>
          
          {/* Sisi Kanan: Grafik Jalur Linier Linimasa SVG */}
          <div className="w-full h-full relative hidden sm:block">
            {/* SVG Dekorasi Atas */}
            <img 
              src="data:image/svg+xml,%3csvg%20width='527'%20height='712'%20viewBox='0%200%20527%20712'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M333.236%20706C333.236%20703.054%20335.624%20700.667%20338.57%20700.667C341.515%20700.667%20343.903%20703.054%20343.903%20706ZM215.394%20479.333L214.516%20479.811L213.964%20478.795L215.049%20478.395L215.394%20479.333ZM523%20366L523.279%20365.04L526.195%20365.888L523.346%20366.938L523%20366ZM3%20214.667L2.72057%20215.627L0.0560073%20214.851L2.60275%20213.749L3%20214.667ZM479.715%206C479.715%203.05448%20482.103%200.666667%20485.049%200.666667C487.994%200.666667%20490.382%203.05448%20490.382%206C490.382%208.94552%20487.994%2011.3333%20485.049%2011.3333C482.103%2011.3333%20479.715%208.94552%20479.715%206ZM337.691%20706.477L214.516%20479.811L216.273%20478.856L339.448%20705.523L337.691%20706.477ZM215.049%20478.395L522.654%20365.062L523.346%20366.938L215.74%20480.272L215.049%20478.395ZM522.721%20366.96L2.72057%20215.627L3.27943%20213.706L523.279%20365.04L522.721%20366.96ZM2.60275%20213.749L484.651%205.08229L485.446%206.91771L3.39725%20215.584L2.60275%20213.749Z'%20fill='%23599AC8'/%3e%3c/svg%3e" 
              className="absolute h-[250px] top-[-230px] right-[-60px] sm:h-[500px] sm:top-[-500px] sm:right-[-50px] lg:h-[550px] lg:top-[-120px] lg:right-[-150px] min-[1600px]:h-[600px] min-[1600px]:right-[-380px]" 
              alt="" 
            />
            {/* SVG Dekorasi Bawah */}
            <img 
              src="data:image/svg+xml,%3csvg%20width='609'%20height='787'%20viewBox='0%200%20609%20787'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M0.666667%206C0.666667%208.94552%203.05448%2011.3333%206%2011.3333C8.94552%2011.3333%2011.3333%208.94552%2011.3333%206C11.3333%203.05448%208.94552%200.666667%206%200.666667C3.05448%200.666667%200.666667%203.05448%200.666667%206ZM272.5%20232.5L273.187%20233.226L273.997%20232.46L273.148%20231.738L272.5%20232.5ZM94.5%20401L93.8125%20400.274L92.632%20401.391L94.1618%20401.941L94.5%20401ZM606.5%20585L607.185%20585.729L608.374%20584.611L606.838%20584.059L606.5%20585ZM392.667%20781C392.667%20783.945%20395.054%20786.333%20398%20786.333C400.946%20786.333%20403.333%20783.945%20403.333%20781C403.333%20778.055%20400.946%20775.667%20398%20775.667C395.054%20775.667%20392.667%20778.055%20392.667%20781ZM5.35239%206.76197L271.852%20233.262L273.148%20231.738L6.64761%205.23803L5.35239%206.76197ZM271.813%20231.774L93.8125%20400.274L95.1875%20401.726L273.187%20233.226L271.813%20231.774ZM94.1618%20401.941L606.162%20585.941L606.838%20584.059L94.8382%20400.059L94.1618%20401.941ZM605.815%20584.271L397.315%20780.271L398.685%20781.729L607.185%20585.729L605.815%20584.271Z'%20fill='%23599AC8'/%3e%3c/svg%3e" 
              className="absolute h-[250px] bottom-[-55px] right-[-120px] md:h-[550px] md:bottom-[-200px] md:right-[-150px] lg:h-[550px] lg:bottom-[-200px] lg:right-[-150px] min-[1600px]:h-[600px] min-[1600px]:right-[-340px]" 
              alt="" 
            />
          </div>
        </div>
        <div className="absolute inset-0 z-10 bg-orange-primary/75 pointer-events-none" />
      </section>

      {/* ================= SECTION SEJARAH KAMI & PETA WILAYAH ================= */}
      <section className="relative mx-container py-4 md:py-16 mt-12 px-4 md:px-12">
        <div className="flex flex-col md:mx-42 xl:mx-0 mt-14 md:mt-0 xl:flex-row gap-14 md:gap-16 justify-between">
          <div>
            <div className="grid grid-cols-4 gap-3 opacity-20">
              {Array.from({ length: 24 }).map((_, i) => (
                <div key={i} className="w-2 h-2 bg-blue-900 rounded-full"></div>
              ))}
            </div>
          </div>
          
          <div className="max-w-[1000px]">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="md:col-span-3 space-y-5">
                <h2 className={`${kronaOne.className} text-2xl text-[#003B6B] uppercase tracking-wide`}>
                  {currentLang === "EN" ? "OUR HISTORY" : "SEJARAH KAMI"}
                </h2>
                
                <div className="space-y-6 font-spartan font-normal text-lg md:text-2xl text-[#003B6B] text-justify leading-relaxed">
                  {currentLang === "EN" ? (
                    <>
                      <p>
                        <span className="font-bold">2022</span> - PT. Prima Synergy Petroleum Indonesia (PSPI) is the result of the business expansion of PT. Prima Artha Adhirajasa (PAA), a company engaged in fuel distribution since October 2022 under the agency of PT. Elnusa Petrofin.
                      </p>
                      <p>
                        <span className="font-bold">2023</span> - In December 2022, PT. Prima Artha Adhirajasa successfully expanded its distribution coverage to the Sulawesi region. Then, in 2023, PT. Prima Artha Adhirajasa distribution routes expanded further to cover the entire regions of Sumatra and Sulawesi.
                      </p>
                      <p>
                        <span className="font-bold">2024</span> - Backed by solid experience in this industry, PT. Prima Synergy Petroleum Indonesia was established in 2024 with the aim of delivering better quality and has been officially registered as a partner of PT. Pertamina Patra Niaga. Equipped with extensive experience and maximum performance, the company successfully expanded its distribution coverage to Northern Sumatra (Sumbagut), Southern Sumatra (Sumbagsel), Kalimantan, and Sulawesi.
                      </p>
                      <p>
                        <span className="font-bold">2025</span> - PT. Prima Synergy Petroleum Indonesia remains continuously committed to providing the best service and quality to partners, working hand in hand with PT. Prima Artha Adhirajasa in delivering transportation services as a safe, fast, and trusted transporter.
                      </p>
                    </>
                  ) : (
                    <>
                      <p>
                        <span className="font-bold">2022</span> - PT. Prima Synergy Petroleum Indonesia (PSPI) adalah hasil dari pelebaran bisnis PT. Prima Artha Adhirajasa (PAA) sebuah perusahaan yang bergerak di bidang pendistribusian BBM sejak Oktober 2022 dengan keagenan PT. Elnusa Petrofin.
                      </p>
                      <p>
                        <span className="font-bold">2023</span> - Pada Desember 2022, PT. Prima Artha Adhirajasa berhasil memperluas cakupan distribusinya ke wilayah Sulawesi. Lalu, pada 2023, jalur pendistribusian PT. Prima Artha Adhirajasa semakin luas hingga mencakup seluruh wilayah Sumatera dan Sulawesi.
                      </p>
                      <p>
                        <span className="font-bold">2024</span> - Dengan pengalaman yang solid di industri ini, PT. Prima Synergy Petroleum Indonesia didirikan pada tahun 2024 dengan tujuan untuk menghadirkan kualitas yang lebih baik dan telah resmi terdaftar sebagai mitra PT. Pertamina Patra Niaga. Berbekal pengalaman dan kinerja yang maksimal, perusahaan ini berhasil memperluas cakupan distribusinya ke wilayah Sumbagut, Sumbangsel, Kalimantan, dan Sulawesi.
                      </p>
                      <p>
                        <span className="font-bold">2025</span> - PT. Prima Synergy Petroleum Indonesia akan terus berkomitmen untuk memberikan pelayanan dan kualitas terbaik kepada para mitra, serta bekerja sama dengan PT. Prima Artha Adhirajasa dalam menyediakan jasa pengantaran sebagai transportir yang aman, cepat, dan terpercaya.
                      </p>
                    </>
                  )}
                </div>
              </div>

              {/* Komponen Peta Indonesia (MOR 1 - 7) */}
              <div className="md:col-span-3 w-[94vw] sm:w-[95vw] md:w-[96vw] lg:w-[98vw] xl:w-[75vw] 2xl:w-[73vw] min-[1580px]:w-[69vw] mt-4">
                <img 
                  src="/about/map-about.png" 
                  className="relative w-full h-auto object-contain rounded-xl" 
                  alt={currentLang === "EN" ? "Operational Region Map MOR Pertamina PT. Prima Synergy Petroleum Indonesia" : "Peta Wilayah Operasional MOR Pertamina PT. Prima Synergy Petroleum Indonesia"} 
                />
              </div>

              <div className="md:col-span-3 mt-[-20px]">
                <div>
                  <p className="font-spartan font-normal text-lg md:text-2xl text-[#003B6B] text-justify leading-relaxed">
                    {currentLang === "EN" 
                      ? "In a short period, we have served more than 300 customers across various provinces in Indonesia, proving our commitment to always be the best."
                      : "Dalam waktu singkat, kami telah melayani lebih dari 300 pelanggan di berbagai provinsi di Indonesia, membuktikan komitmen kami untuk selalu menjadi yang terbaik."
                    }
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SECTION OUR GOALS TIMELINE ================= */}
      <section className="grid gap-16 bg-white w-full mt-24 mb-32 px-4 md:px-0">
        <div className="flex flex-col md:flex-row justify-center gap-5 mx-4 sm:mx-28 md:gap-0 md:mx-auto md:mx-container">
          <h2 className={`${koulen.className} text-[#DDDDDD] text-5xl sm:text-6xl md:text-7xl lg:text-[10rem] lg:leading-[132px] md:max-w-52 lg:max-w-md sticky top-24 h-fit`}>
            OUR GOALS
          </h2>
          
          <ul className="max-w-3xl">
            {/* Timeline Item 1 */}
            <li className="relative flex gap-3 sm:gap-16 md:gap-10 lg:gap-20 max-w-xl pb-20 items-baseline">
              <div className="max-w-8 shrink-0 flex-1">
                <div className="before:absolute before:left-[6.5px] sm:before:left-[1.9%] md:before:left-[9.5px] lg:before:left-[13px] before:h-full before:w-[2px] sm:before:w-1 before:bg-[#DDDDDD] shrink-0">
                  <img className="w-4 sm:w-6 lg:w-20 shrink-0" src="data:image/svg+xml,%3csvg%20width='30'%20height='30'%20viewBox='0%200%2030%2030'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3ccircle%20cx='15'%20cy='15'%20r='15'%20fill='%23DDDDDD'/%3e%3c/svg%3e" alt="bullet-timeline" />
                </div>
              </div>
              <div className="flex-1 font-spartan text-[#003B6B] grid gap-2 sm:translate-y-[-5px]">
                <h3 className="font-bold text-xl sm:text-3xl md:text-2xl lg:text-3xl">
                  {currentLang === "EN" ? "Become a Trusted Partner" : "Menjadi Mitra Terpercaya"}
                </h3>
                <p className="text-md sm:text-xl lg:text-2xl font-normal lg:leading-relaxed text-justify">
                  {currentLang === "EN" 
                    ? "Building our reputation as a trusted Bio Solar B40 distribution network across Indonesia, we are committed to providing efficient and environmentally friendly energy solutions for every customer."
                    : "Membangun citra sebagai jaringan distribusi Bio Solar B40 yang dipercaya di seluruh Indonesia, kami berkomitmen untuk menyediakan solusi energi yang efisien dan ramah lingkungan bagi setiap pelanggan."
                  }
                </p>
              </div>
            </li>

            {/* Timeline Item 2 */}
            <li className="relative flex gap-3 sm:gap-16 md:gap-10 lg:gap-20 max-w-xl pb-20 items-baseline">
              <div className="max-w-8 shrink-0 flex-1">
                <div className="before:absolute before:left-[6.5px] sm:before:left-[1.9%] md:before:left-[9.5px] lg:before:left-[13px] before:h-full before:w-[2px] sm:before:w-1 before:bg-[#DDDDDD] shrink-0">
                  <img className="w-4 sm:w-6 lg:w-20 shrink-0" src="data:image/svg+xml,%3csvg%20width='30'%20height='30'%20viewBox='0%200%2030%2030'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3ccircle%20cx='15'%20cy='15'%20r='15'%20fill='%23DDDDDD'/%3e%3c/svg%3e" alt="bullet-timeline" />
                </div>
              </div>
              <div className="flex-1 font-spartan text-[#003B6B] grid gap-2 sm:translate-y-[-5px]">
                <h3 className="font-bold text-xl sm:text-3xl md:text-2xl lg:text-3xl">
                  {currentLang === "EN" ? "Continuous Innovation" : "Inovasi Berkelanjutan"}
                </h3>
                <p className="text-md sm:text-xl lg:text-2xl font-normal lg:leading-relaxed text-justify">
                  {currentLang === "EN" 
                    ? "Actively developing and launching innovative products that fulfill market demands, ensuring that every energy challenge can be resolved with our best solutions."
                    : "Secara aktif mengembangkan dan meluncurkan produk inovatif yang memenuhi kebutuhan pasar, memastikan bahwa setiap tantangan energi dapat teratasi dengan solusi terbaik dari kami."
                  }
                </p>
              </div>
            </li>

            {/* Timeline Item 3 */}
            <li className="relative flex gap-3 sm:gap-16 md:gap-10 lg:gap-20 max-w-xl pb-20 items-baseline">
              <div className="max-w-8 shrink-0 flex-1">
                <div className="before:absolute before:left-[6.5px] sm:before:left-[1.9%] md:before:left-[9.5px] lg:before:left-[13px] before:h-full before:w-[2px] sm:before:w-1 before:bg-[#DDDDDD] shrink-0">
                  <img className="w-4 sm:w-6 lg:w-20 shrink-0" src="data:image/svg+xml,%3csvg%20width='30'%20height='30'%20viewBox='0%200%2030%2030'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3ccircle%20cx='15'%20cy='15'%20r='15'%20fill='%23DDDDDD'/%3e%3c/svg%3e" alt="bullet-timeline" />
                </div>
              </div>
              <div className="flex-1 font-spartan text-[#003B6B] grid gap-2 sm:translate-y-[-5px]">
                <h3 className="font-bold text-xl sm:text-3xl md:text-2xl lg:text-3xl">
                  {currentLang === "EN" ? "Excellent Service" : "Pelayanan Prima"}
                </h3>
                <p className="text-md sm:text-xl lg:text-2xl font-normal lg:leading-relaxed text-justify">
                  {currentLang === "EN" 
                    ? "Delivering fast and responsive services that exceed customer expectations, creating satisfying experiences and establishing robust, long-term relationships."
                    : "Memberikan layanan cepat dan responsif yang melebihi ekspektasi pelanggan, menciptakan pengalaman yang memuaskan dan menjalin hubungan jangka panjang yang kuat."
                  }
                </p>
              </div>
            </li>

            {/* Timeline Item 4 */}
            <li className="relative flex gap-3 sm:gap-16 md:gap-10 lg:gap-20 max-w-xl pb-20 items-baseline">
              <div className="max-w-8 shrink-0 flex-1">
                <div className="before:absolute before:left-[6.5px] sm:before:left-[1.9%] md:before:left-[9.5px] lg:before:left-[13px] before:h-full before:w-[2px] sm:before:w-1 before:bg-[#DDDDDD] shrink-0">
                  <img className="w-4 sm:w-6 lg:w-20 shrink-0" src="data:image/svg+xml,%3csvg%20width='30'%20height='30'%20viewBox='0%200%2030%2030'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3ccircle%20cx='15'%20cy='15'%20r='15'%20fill='%23DDDDDD'/%3e%3c/svg%3e" alt="bullet-timeline" />
                </div>
              </div>
              <div className="flex-1 font-spartan text-[#003B6B] grid gap-2 sm:translate-y-[-5px]">
                <h3 className="font-bold text-xl sm:text-3xl md:text-2xl lg:text-3xl">
                  {currentLang === "EN" ? "Synergy and Integration" : "Sinergi dan Integrasi"}
                </h3>
                <p className="text-md sm:text-xl lg:text-2xl font-normal lg:leading-relaxed text-justify">
                  {currentLang === "EN" 
                    ? "Building solid collaboration with multiple partners, creating mutually beneficial synergies, and positioning ourselves as an integrated enterprise with the highest standards."
                    : "Membangun kolaborasi yang solid dengan berbagai mitra, menciptakan sinergi yang saling menguntungkan dan menjadikan kami perusahaan terintegrasi dengan standar tertinggi."
                  }
                </p>
              </div>
            </li>

            {/* Timeline Item 5 */}
            <li className="relative flex gap-3 sm:gap-16 md:gap-10 lg:gap-20 max-w-xl pb-20 items-baseline">
              <div className="max-w-8 shrink-0 flex-1">
                <div className="before:absolute before:left-[6.5px] sm:before:left-[1.9%] md:before:left-[9.5px] lg:before:left-[13px] before:h-full before:w-[2px] sm:before:w-1 before:bg-[#DDDDDD] shrink-0">
                  <img className="w-4 sm:w-6 lg:w-20 shrink-0" src="data:image/svg+xml,%3csvg%20width='30'%20height='30'%20viewBox='0%200%2030%2030'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3ccircle%20cx='15'%20cy='15'%20r='15'%20fill='%23DDDDDD'/%3e%3c/svg%3e" alt="bullet-timeline" />
                </div>
              </div>
              <div className="flex-1 font-spartan text-[#003B6B] grid gap-2 sm:translate-y-[-5px]">
                <h3 className="font-bold text-xl sm:text-3xl md:text-2xl lg:text-3xl">
                  {currentLang === "EN" ? "Sustainable Social Responsibility" : "Tanggung Jawab Sosial Berkelanjutan"}
                </h3>
                <p className="text-md sm:text-xl lg:text-2xl font-normal lg:leading-relaxed text-justify">
                  {currentLang === "EN" 
                    ? "Implementing sustainable social responsibility practices, imparting a positive impact on the surrounding community and environment, and contributing to a better development."
                    : "Mengimplementasikan praktek tanggung jawab sosial yang berkelanjutan, memberikan dampak positif bagi masyarakat dan lingkungan sekitar, serta berkontribusi pada pembangunan yang lebih baik."
                  }
                </p>
              </div>
            </li>
          </ul>
        </div>
        
        {/* Dekorasi Gambar Truk Operasional */}
        <div className="w-full md:max-w-9xl md:mx-auto flex justify-center md:justify-end">
          <img src="/about/truck.png" className="w-3/4 h-auto object-contain" alt="truck" />
        </div>
      </section>

      {/* ================= SECTION STRUKTUR PERUSAHAAN ================= */}
      <section className="grid sm:gap-4 md:gap-8 py-8 md:py-28 bg-[#D7F2FF]">
        <div className="text-center mx-container px-4">
          <div>
            <h2 className={`${koulen.className} text-2xl sm:text-4xl md:text-5xl xl:text-6xl text-[#003B6B] tracking-wide uppercase`}>
              {currentLang === "EN" ? "Company Structure" : "Struktur Perusahaan"}
            </h2>
          </div>
        </div>
        
        {/* Kontainer Gambar Bagan Struktur */}
        <div className="max-w-5xl mx-auto mt-4 mx-container flex justify-center px-4 w-full">
          <img 
            src="/about/company-structure.png" 
            alt={currentLang === "EN" ? "Management Organizational Structure Chart" : "Bagan Struktur Organisasi Manajemen Perusahaan"} 
            className="w-full md:w-[70vw] h-auto object-contain rounded-xl shadow-sm" 
          />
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
              {currentLang === "EN" ? "Contact Us" : "Kontak Kami"}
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
              {currentLang === "EN" ? "Address" : "Alamat"}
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
          aria-label={currentLang === "EN" ? "Contact us via WhatsApp" : "Hubungi kami via WhatsApp"}
        >
          <MessageCircle className="w-6 h-6 md:w-7 h-7 fill-white text-[#25D366]" />
        </a>
      </div>
    </main>
  );
}