"use client";

import { MessageCircle } from "lucide-react";
import type { Branch } from "@/lib/content/types";
import { whatsappUrl } from "@/lib/content/types";

type Props = {
  branches: Branch[];
  schoolName: string;
  label?: string;
};

export default function WhatsAppFloat({ branches, schoolName, label = "WhatsApp" }: Props) {
  const branch = branches[0];
  if (!branch) return null;

  const href = whatsappUrl(branch, schoolName);

  return (
    <a
      href={href}
      onClick={(e) => {
        if (href === "#") e.preventDefault();
      }}
      aria-label="Hubungi Main Riang via WhatsApp"
      className={`fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full px-4 py-3 font-bold text-white shadow-2xl transition sm:bottom-7 sm:right-7 ${href === "#"
          ? "bg-slate-400 cursor-not-allowed"
          : "bg-theme hover:bg-theme-dark hover:-translate-y-1"
        }`}
    >
      <MessageCircle className="size-5" />
      <span className="hidden sm:inline">{label}</span>
    </a>
  );
}
