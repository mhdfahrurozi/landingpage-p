"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { Dialog, DialogContent, DialogTrigger, DialogClose, DialogTitle } from "@/components/ui/dialog";

const menuItems = [
  { label: "BERANDA", href: "#" },
  { label: "TENTANG KAMI", href: "#" },
  { label: "PRODUK KAMI", href: "#" },
  { label: "LEGALITAS", href: "#" },
  { label: "MITRA KAMI", href: "#" },
  { label: "PUBLIKASI", href: "#" },
  { label: "INFORMASI PENGIRIMAN", href: "#" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Jika posisi scroll lebih dari 20px, ubah background menjadi solid
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 text-white px-6 md:px-12 lg:px-24 flex justify-between items-center transition-all duration-500 ${
        isScrolled
          ? "bg-[#00528C] shadow-lg py-3" // Saat di-scroll ke bawah: Biru Solid
          : "bg-gradient-to-b from-[#003B6B]/80 via-[#004B87]/40 to-transparent py-5 backdrop-blur-[2px]" // Saat di paling atas: Gradasi Biru Halus ke Transparan
      }`}
    >
      {/* Brand Logo & Text */}
      <div className="flex items-center space-x-3 select-none">
        <div className="leading-tight font-sans tracking-wide text-left">
          <div className="font-bold text-sm md:text-base tracking-normal">PT. PRIMA SYNERGY</div>
          <div className="text-[10px] md:text-xs tracking-widest text-gray-200 font-medium">PETROLEUM INDONESIA</div>
        </div>
      </div>

      {/* Desktop Navigation */}
      <div className="hidden lg:flex items-center space-x-6 text-xs font-bold tracking-wider">
        {menuItems.map((item, index) => (
          <Link key={index} href={item.href} className="hover:text-blue-200 transition-colors duration-200">
            {item.label}
          </Link>
        ))}
      </div>

      {/* Mobile Navigation (Shadcn Dialog Drawer) */}
      <div className="lg:hidden">
        <Dialog>
          <DialogTrigger asChild>
            <button className="p-2 text-white focus:outline-none hover:opacity-80 transition-opacity" aria-label="Open Menu">
              <Menu className="w-6 h-6" />
            </button>
          </DialogTrigger>
          <DialogContent className="fixed !left-0 !top-0 !translate-x-0 !translate-y-0 !max-w-none w-screen h-screen bg-[#005294] border-none text-white p-0 flex flex-col justify-start z-[100] animate-none data-[state=open]:animate-none rounded-none [&>button]:hidden">
            <DialogTitle className="sr-only">Menu Navigasi</DialogTitle>
            
            {/* Header Pop-up */}
            <div className="flex justify-between items-center px-6 py-4 border-b border-white/10">
              <div className="flex items-center space-x-3">
                <div className="relative w-10 h-10 flex items-center justify-center">
                  {/* Taruh Logo Image Anda di sini jika diperlukan */}
                  <Image 
                    src="/logo.png" 
                    alt="Logo" 
                    width={40} 
                    height={40} 
                    className="object-contain"
                  />
                </div>
                <div className="leading-tight text-left">
                  <div className="font-bold text-sm">PT. PRIMA SYNERGY</div>
                  <div className="text-xs tracking-widest text-blue-200">PETROLEUM INDONESIA</div>
                </div>
              </div>
              
              {/* Satu-satunya tombol silang yang aktif di pojok kanan header */}
              <DialogClose className="p-2 text-white opacity-80 hover:opacity-100 transition-opacity focus:outline-none">
                <X className="w-6 h-6" />
              </DialogClose>
            </div>

            {/* Menu List */}
            <div className="flex flex-col items-center justify-center flex-1 space-y-6 text-lg font-bold tracking-wider">
              {menuItems.map((item, index) => (
                <DialogClose key={index} asChild>
                  <Link href={item.href} className="hover:text-blue-300 transition-colors w-full text-center py-2 border-b border-white/5 last:border-none uppercase">
                    {item.label}
                  </Link>
                </DialogClose>
              ))}
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </nav>
  );
}