"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Menu, X, Globe, ChevronDown } from "lucide-react";

const menuItems = [
  { href: "/", label: { ID: "BERANDA", EN: "HOME" } },
  { href: "/about", label: { ID: "TENTANG KAMI", EN: "ABOUT US" } },
  { href: "/product", label: { ID: "PRODUK KAMI", EN: "OUR PRODUCTS" } },
  { href: "/legality", label: { ID: "LEGALITAS", EN: "LEGALITY" } },
  { href: "/partnership", label: { ID: "MITRA KAMI", EN: "OUR PARTNERS" } },
  { href: "/publication", label: { ID: "PUBLIKASI", EN: "PUBLICATIONS" } },
  { href: "/lacak", label: { ID: "INFORMASI PENGIRIMAN", EN: "DELIVERY INFO" } },
];

interface NavbarProps {
  currentLang: "ID" | "EN";
  setCurrentLang: (lang: "ID" | "EN") => void;
}

export default function Navbar({ currentLang, setCurrentLang }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDesktopDropdownOpen, setIsDesktopDropdownOpen] = useState(false);
  const [isMobileDropdownOpen, setIsMobileDropdownOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const desktopDropdownRef = useRef<HTMLDivElement>(null);
  const mobileDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (desktopDropdownRef.current && !desktopDropdownRef.current.contains(event.target as Node)) {
        setIsDesktopDropdownOpen(false);
      }
      if (mobileDropdownRef.current && !mobileDropdownRef.current.contains(event.target as Node)) {
        setIsMobileDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const changeLanguage = (lang: "ID" | "EN") => {
    setCurrentLang(lang);
    setIsDesktopDropdownOpen(false);
    setIsMobileDropdownOpen(false);
  };

  return (
    <>
      {/* NAVBAR UTAMA: Diisolasi menggunakan z-[9999999] murni inline style */}
      <nav
        style={{ zIndex: 9999999, isolation: 'isolate' }}
        className={`fixed top-0 left-0 w-full text-white px-4 md:px-8 lg:px-12 xl:px-20 flex justify-between items-center transition-all duration-500 ${
          isScrolled
            ? "bg-[#00528C] shadow-lg py-2.5" 
            : "bg-gradient-to-b from-[#003B6B]/80 via-[#004B87]/40 to-transparent py-4 backdrop-blur-[2px]" 
        }`}
      >
        {/* Brand Logo */}
        <div className="flex items-center space-x-3 select-none shrink-0 pointer-events-auto">
          <div className="leading-tight font-sans tracking-wide text-left">
            <div className="font-bold text-base md:text-lg lg:text-xl tracking-normal">PT. PRIMA SYNERGY</div>
            <div className="leading-[0.6] text-sm md:text-base lg:text-lg tracking-widest text-gray-200 font-medium">PETROLEUM INDONESIA</div>
          </div>
        </div>

        {/* --- DESKTOP NAVIGATION --- */}
        <div className="hidden lg:flex items-center space-x-5 xl:space-x-8 text-sm xl:text-base tracking-wider pointer-events-auto">
          <div className="flex items-center space-x-4 xl:space-x-6">
            {menuItems.map((item, index) => (
              <Link key={index} href={item.href} className="font-koulen hover:text-blue-200 transition-colors duration-200 uppercase">
                {item.label[currentLang]}
              </Link>
            ))}
          </div>

          {/* Desktop Dropdown */}
          <div className="relative" ref={desktopDropdownRef}>
            <button
              onClick={() => setIsDesktopDropdownOpen(!isDesktopDropdownOpen)}
              className="flex items-center gap-1.5 border border-white/20 bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded-md transition text-xs font-bold shadow-sm cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5 text-blue-200" />
              <span>{currentLang}</span>
              <ChevronDown className={`w-3 h-3 text-gray-300 transition-transform duration-300 ${isDesktopDropdownOpen ? "rotate-180" : ""}`} />
            </button>

            {isDesktopDropdownOpen && (
              <div className="absolute right-0 mt-2 w-32 bg-white rounded-lg shadow-xl border border-gray-100 py-1 text-gray-800 z-50">
                <button
                  onClick={() => changeLanguage("ID")}
                  className={`w-full text-left px-4 py-2 text-xs font-semibold flex items-center justify-between hover:bg-slate-50 transition ${currentLang === "ID" ? "text-[#00528C] bg-blue-50/50" : "text-gray-600"}`}
                >
                  <span>Bahasa (ID)</span>
                  {currentLang === "ID" && <span className="h-1.5 w-1.5 bg-[#00528C] rounded-full"></span>}
                </button>
                <button
                  onClick={() => changeLanguage("EN")}
                  className={`w-full text-left px-4 py-2 text-xs font-semibold flex items-center justify-between hover:bg-slate-50 transition ${currentLang === "EN" ? "text-[#00528C] bg-blue-50/50" : "text-gray-600"}`}
                >
                  <span>English (EN)</span>
                  {currentLang === "EN" && <span className="h-1.5 w-1.5 bg-[#00528C] rounded-full"></span>}
                </button>
              </div>
            )}
          </div>
        </div>

        {/* --- MOBILE NAV CONTROLS --- */}
        <div className="flex lg:hidden items-center space-x-4 pointer-events-auto">
          
          {/* Mobile Quick Dropdown */}
          <div className="relative inline-block" ref={mobileDropdownRef}>
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setIsMobileDropdownOpen(!isMobileDropdownOpen);
              }}
              className="flex items-center gap-1 border border-white/20 bg-white/10 px-3 py-2 rounded-full text-xs font-bold tracking-wider active:scale-95 transition cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5 text-blue-200" />
              <span>{currentLang}</span>
              <ChevronDown className="w-3 h-3 opacity-70" />
            </button>
            
            {isMobileDropdownOpen && (
              <div className="absolute right-0 mt-2 w-32 bg-white rounded-md shadow-2xl text-gray-900 py-1 border border-gray-200 block z-[999999]">
                <button 
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    changeLanguage("ID");
                  }} 
                  className={`w-full text-left px-4 py-2.5 text-xs font-semibold border-b border-gray-100 cursor-pointer block ${currentLang === 'ID' ? 'text-[#00528C] bg-blue-50/40 font-bold' : 'text-gray-700'}`}
                >
                  ID - Indonesia
                </button>
                <button 
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    changeLanguage("EN");
                  }} 
                  className={`w-full text-left px-4 py-2.5 text-xs font-semibold cursor-pointer block ${currentLang === 'EN' ? 'text-[#00528C] bg-blue-50/40 font-bold' : 'text-gray-700'}`}
                >
                  EN - English
                </button>
              </div>
            )}
          </div>

          {/* Mobile Hamburger Button */}
          <button 
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setIsMenuOpen(true);
            }}
            className="p-2 text-white active:scale-90 transition-transform cursor-pointer block" 
            aria-label="Open Menu"
          >
            <Menu className="w-7 h-7" />
          </button>
        </div>
      </nav>

      {/* --- MENU DRAWER MOBILE MURNI --- */}
      <div 
        style={{ zIndex: 99999999 }}
        className={`fixed inset-0 w-screen h-screen bg-[#005294] text-white flex flex-col justify-start transition-transform duration-300 ease-in-out ${
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center px-6 py-4 border-b border-white/10">
          <div className="flex items-center space-x-3">
            <div className="leading-tight text-left">
              <div className="font-bold text-sm">PT. PRIMA SYNERGY</div>
              <div className="text-xs tracking-widest text-blue-200">PETROLEUM INDONESIA</div>
            </div>
          </div>
          <button 
            type="button"
            onClick={() => setIsMenuOpen(false)}
            className="p-2 text-white opacity-80 hover:opacity-100 transition-opacity focus:outline-none cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="flex flex-col items-center justify-start flex-1 space-y-4 text-base font-bold tracking-wider px-6 overflow-y-auto py-6">
          {menuItems.map((item, index) => (
            <Link 
              key={index} 
              href={item.href} 
              onClick={() => setIsMenuOpen(false)}
              className="font-koulen hover:text-blue-300 transition-colors w-full text-center py-2.5 border-b border-white/5 last:border-none uppercase text-sm md:text-base"
            >
              {item.label[currentLang]}
            </Link>
          ))}

          <div className="pt-4 text-center">
            <p className="text-[11px] font-medium text-blue-200 uppercase tracking-widest flex items-center justify-center gap-1">
              <Globe className="w-3 h-3" /> {currentLang === "ID" ? "Bahasa Aktif: Indonesia" : "Active Language: English"}
            </p>
          </div>
        </div>
      </div>
    </>
  );
}