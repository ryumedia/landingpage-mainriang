"use client";

import type { SchoolContent } from "@/lib/content/types";
import { isUsableImage } from "@/lib/assets";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export default function MobileNav({ content }: { content: SchoolContent }) {
  const [open, setOpen] = useState(false);
  const { navbar, logo } = content;

  return (
    <div className="md:hidden">
      <button
        aria-label={open ? "Tutup menu" : "Buka menu"}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="rounded-xl p-2 text-ink hover:bg-line/40"
      >
        {open ? <X /> : <Menu />}
      </button>

      {open && (
        <div className="absolute left-4 right-4 top-[72px] rounded-2xl border border-line bg-white p-3 shadow-2xl">
          {isUsableImage(logo) && (
            <Image
              src={logo}
              alt="Logo Main Riang"
              width={40}
              height={40}
              className="mb-2 size-10 rounded-2xl object-contain shadow-sm"
            />
          )}
          {navbar.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block rounded-xl px-4 py-3 font-semibold text-ink/80 hover:bg-theme-soft/60"
            >
              {link.label}
            </a>
          ))}
          <a
            href={navbar.ctaHref}
            onClick={() => setOpen(false)}
            className="mt-2 block rounded-xl bg-theme px-4 py-3 text-center font-bold text-white"
          >
            {navbar.ctaLabel}
          </a>
          <Link
            href={navbar.switcher.href}
            onClick={() => setOpen(false)}
            className="mt-2 block rounded-xl border border-theme/20 px-4 py-3 text-center font-bold text-theme"
          >
            {navbar.switcher.label}
          </Link>
        </div>
      )}
    </div>
  );
}
