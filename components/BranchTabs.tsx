"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronDown, ExternalLink, FileText, MapPin, MessageCircle } from "lucide-react";
import type { Branch } from "@/lib/content/types";
import { whatsappUrl } from "@/lib/content/types";
import { isPlaceholder } from "@/lib/assets";

type Props = {
  branches: Branch[];
  schoolName: string;
  /** Hasil cek server: foto mana yang benar-benar ada di public/ */
  photoExists?: Record<string, boolean>;
  labels: {
    selectTitle: string;
    tablist: string;
    whatsapp: string;
    maps: string;
    pricelist: string;
  };
};

export default function BranchTabs({ branches, schoolName, photoExists = {}, labels }: Props) {
  const [active, setActive] = useState(branches[0]?.id ?? "");
  const branch = branches.find((item) => item.id === active) ?? branches[0];

  if (!branch) return null;

  const wa = whatsappUrl(branch, schoolName);
  const noMaps = isPlaceholder(branch.mapsUrl);
  const noPricelist = isPlaceholder(branch.pricelistUrl);
  const hasPhoto = photoExists[branch.id] ?? false;

  return (
    <div className="rounded-[2rem] border border-line bg-white p-3 shadow-[0_20px_60px_rgba(60,34,90,.08)]">
      {/* Mobile: dropdown supaya semua cabang terlihat tanpa perlu digeser */}
      <div className="md:hidden">
        <label
          htmlFor="branch-select"
          className="block rounded-2xl bg-theme px-5 py-3 text-xs font-black uppercase tracking-[.14em] text-white"
        >
          {labels.selectTitle}
        </label>
        <div className="relative mt-2">
          <select
            id="branch-select"
            value={active}
            onChange={(e) => setActive(e.target.value)}
            className="w-full appearance-none rounded-2xl border-2 border-theme bg-white px-5 py-4 pr-12 text-base font-bold text-ink outline-none transition focus:ring-2 focus:ring-theme/40"
          >
            {branches.map((item) => (
              <option key={item.id} value={item.id}>
                {item.shortName}
              </option>
            ))}
          </select>
          <ChevronDown
            aria-hidden="true"
            className="pointer-events-none absolute right-4 top-1/2 size-5 -translate-y-1/2 text-theme"
          />
        </div>
      </div>

      {/* Desktop: tab list */}
      <div
        role="tablist"
        aria-label={labels.tablist}
        className="hidden gap-2 rounded-2xl bg-theme-soft/40 p-2 md:flex"
      >
        {branches.map((item) => {
          const selected = item.id === active;
          return (
            <button
              key={item.id}
              id={`branch-tab-${item.id}`}
              role="tab"
              aria-selected={selected}
              aria-controls="branch-panel"
              onClick={() => setActive(item.id)}
              className={`min-w-max rounded-xl px-5 py-3 text-sm font-bold transition ${selected
                  ? "bg-theme text-white shadow-md"
                  : "text-ink/80 hover:bg-white"
                }`}
            >
              {item.shortName}
            </button>
          );
        })}
      </div>

      <div
        key={branch.id}
        id="branch-panel"
        role="tabpanel"
        aria-labelledby={`branch-tab-${branch.id}`}
        className="grid gap-8 p-5 sm:p-8 md:grid-cols-[1fr_.9fr] md:items-center"
      >
        <div>
          <h3 className="text-2xl font-black tracking-tight text-ink sm:text-3xl">
            {branch.name}
          </h3>
          <div className="mt-5 flex gap-3 text-muted">
            <MapPin className="mt-1 size-5 shrink-0 text-theme" />
            <p>{branch.address}</p>
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={wa}
              aria-label={`Hubungi ${branch.name} via WhatsApp`}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-3 font-bold transition ${wa === "#"
                  ? "cursor-not-allowed bg-slate-200 text-slate-500"
                  : "bg-theme text-white hover:bg-theme-dark hover:-translate-y-0.5"
                }`}
              onClick={(e) => {
                if (wa === "#") e.preventDefault();
              }}
            >
              <MessageCircle className="size-5" />
              {labels.whatsapp}
            </a>

            <a
              href={noMaps ? "#" : branch.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className={`inline-flex items-center gap-2 rounded-full border px-5 py-3 font-bold ${noMaps
                  ? "cursor-not-allowed border-slate-200 text-slate-400"
                  : "bg-[#057512] text-white hover:bg-[#004f09] hover:-translate-y-0.5"
                }`}
              onClick={(e) => {
                if (noMaps) e.preventDefault();
              }}
            >
              <ExternalLink className="size-4" />
              {labels.maps}
            </a>

            <a
              href={noPricelist ? "#" : branch.pricelistUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`Lihat pricelist ${branch.name}`}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-3 font-bold transition ${noPricelist
                  ? "cursor-not-allowed bg-slate-200 text-slate-500"
                  : "bg-accent text-accent-text hover:bg-accent/85 hover:-translate-y-0.5"
                }`}
              onClick={(e) => {
                if (noPricelist) e.preventDefault();
              }}
            >
              <FileText className="size-5" />
              {labels.pricelist}
            </a>
          </div>
        </div>

        <div
          className={`relative aspect-[4/3] overflow-hidden rounded-[1.5rem] ${hasPhoto ? "" : "placeholder-image p-5"
            }`}
        >
          {hasPhoto ? (
            <Image
              src={branch.photo}
              alt={`Foto ${branch.name}`}
              fill
              sizes="(max-width: 768px) 100vw, 40vw"
              className="object-cover"
            />
          ) : (
            <div className="absolute inset-0 flex items-end bg-white/60 p-4 backdrop-blur-sm">
              <p className="text-xs font-bold text-muted">PLACEHOLDER FOTO CABANG</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
