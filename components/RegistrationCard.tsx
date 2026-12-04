"use client";

import type { Registration } from "@/lib/content/types";
import { isPlaceholder } from "@/lib/assets";
import { ArrowRight, FlaskConical, Palette, Sparkles, UserPlus } from "lucide-react";

const icons: Record<string, React.ComponentType<React.ComponentProps<typeof Sparkles>>> = {
  UserPlus,
  FlaskConical,
  Palette
};

export default function RegistrationCard({ item }: { item: Registration }) {
  const Icon = icons[item.icon] ?? Sparkles;
  const placeholder = isPlaceholder(item.url);

  return (
    <a
      href={placeholder ? "#" : item.url}
      target="_blank"
      rel="noreferrer"
      aria-label={`Daftar ${item.title}`}
      onClick={(e) => {
        if (placeholder) e.preventDefault();
      }}
      className={`group flex flex-col rounded-[2rem] border-2 border-theme/45 bg-white p-7 transition ${
        placeholder ? "cursor-not-allowed" : "hover:-translate-y-2 hover:border-theme hover:shadow-xl"
      }`}
    >
      <div className="flex items-center gap-4">
        <span className="flex size-12 items-center justify-center rounded-2xl bg-theme-soft text-theme">
          <Icon className="size-6" />
        </span>
        <h3 className="text-2xl font-black text-ink">{item.title}</h3>
      </div>
      <p className="mt-5 flex-1 leading-7 text-muted">{item.description}</p>
      <span
        className={`mt-8 inline-flex w-fit items-center gap-2 rounded-full px-5 py-3 font-bold transition group-hover:gap-3 ${
          placeholder ? "bg-theme-soft text-theme" : "bg-accent text-accent-text group-hover:bg-theme-dark group-hover:text-white"
        }`}
      >
        {placeholder ? "Segera Hadir" : "Daftar Sekarang"} <ArrowRight className="size-4" />
      </span>
    </a>
  );
}
