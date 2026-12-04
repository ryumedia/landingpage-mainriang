import type { SchoolContent } from "@/lib/content/types";
import { themeVars } from "@/lib/theme";
import { isUsableImage } from "@/lib/assets";
import Image from "next/image";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import MobileNav from "./MobileNav";

export default function Navbar({ content }: { content: SchoolContent }) {
  const { navbar, logo, brandTagline } = content;

  return (
    <header
      style={themeVars(content.theme)}
      className="sticky top-0 z-50 border-b border-line/80 bg-page/90 backdrop-blur-xl"
    >
      <div className="container-page relative flex h-[72px] items-center justify-between">
        <Link href="/" className="flex items-center gap-3" aria-label="Main Riang">
          {isUsableImage(logo) ? (
            <Image
              src={logo}
              alt="Logo Main Riang"
              width={40}
              height={40}
              className="size-10 rounded-2xl object-contain shadow-sm"
              priority
            />
          ) : (
            <span className="flex size-10 items-center justify-center rounded-2xl bg-theme text-lg font-black text-white shadow-sm">
              MR
            </span>
          )}
          <span>
            <span className="block text-sm font-black tracking-[.08em] text-ink">MAIN RIANG</span>
            <span className="block text-[10px] font-bold tracking-[.18em] text-muted">
              {brandTagline.split("•").pop()?.trim() || brandTagline}
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Navigasi utama">
          {navbar.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-ink/80 transition hover:text-theme"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href={navbar.switcher.href}
            className="hidden rounded-full border border-theme/20 bg-white px-4 py-2.5 text-sm font-bold text-theme transition hover:-translate-y-0.5 hover:bg-theme-soft lg:inline-flex"
          >
            {navbar.switcher.label}
          </Link>
          <a
            href={navbar.ctaHref}
            className="hidden items-center gap-2 rounded-full bg-theme px-4 py-2.5 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-theme-dark sm:inline-flex"
          >
            <MessageCircle className="size-4" />
            {navbar.ctaLabel}
          </a>
          <MobileNav content={content} />
        </div>
      </div>
    </header>
  );
}
