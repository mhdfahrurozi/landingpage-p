"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import { Dialog, DialogContent, DialogClose, DialogTitle } from "@/components/ui/dialog";

export default function FraudPopup() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // 1. Cek apakah di sesi ini user sudah pernah melihat/menutup popup
    const hasSeenPopup = sessionStorage.getItem("hasSeenFraudPopup");

    // 2. Jika belum pernah, berikan delay sedikit agar transisi terasa smooth
    if (!hasSeenPopup) {
      const timer = setTimeout(() => setIsOpen(true), 800);
      return () => clearTimeout(timer);
    }
  }, []);

  // 3. Fungsi untuk menangani perubahan status Dialog (buka/tutup)
  const handleOpenChange = (open: boolean) => {
    setIsOpen(open);
    
    // Jika dialog ditutup (open === false), simpan status ke sessionStorage
    if (!open) {
      sessionStorage.setItem("hasSeenFraudPopup", "true");
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent className="max-w-[90%] sm:max-w-2xl bg-transparent border-none rounded-lg shadow-2xl p-0 overflow-hidden z-[110] outline-none">
        {/* Visually Hidden Title untuk keperluan Aksesibilitas (Screen Reader) */}
        <DialogTitle className="sr-only">Pengumuman Hati-Hati Penipuan</DialogTitle>
        
        {/* Tombol Close Custom di pojok kanan atas gambar */}
        <div className="absolute top-3 right-3 z-50">
          <DialogClose className="bg-white/80 hover:bg-white text-gray-700 rounded-full p-1.5 border shadow-md transition-all focus:outline-none">
            <X className="w-4 h-4" />
          </DialogClose>
        </div>

        {/* Kontainer Gambar Responsif */}
        <div className="relative w-full aspect-[4/3] sm:aspect-[16/10] min-h-[250px]">
          <Image
            src="/announcement.png" // Pastikan file ditaruh di dalam folder /public
            alt="Pengumuman Resmi Hati-Hati Penipuan PT. Prima Synergy Petroleum Indonesia"
            fill
            priority
            className="object-contain sm:object-cover rounded-lg"
          />
        </div>
      </DialogContent>
    </Dialog>
  );
}