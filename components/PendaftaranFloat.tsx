"use client";

import { CircleCheckBig } from "lucide-react";

export default function PendaftaranFloat({ label = "Daftar" }: { label?: string }) {
  return (
    <a
      href="#pendaftaran"
      aria-label="Menuju bagian Pendaftaran"
      className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-theme px-4 py-3 font-bold text-white shadow-2xl transition hover:-translate-y-1 hover:bg-theme-dark sm:bottom-7 sm:right-7"
    >
      <CircleCheckBig className="size-5" />
      <span>{label}</span>
    </a>
  );
}
