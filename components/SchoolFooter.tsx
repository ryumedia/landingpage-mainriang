import type { SchoolContent } from "@/lib/content/types";
import { publicFileExists } from "@/lib/server-image";
import Image from "next/image";

export default function SchoolFooter({ content }: { content: SchoolContent }) {
  const year = new Date().getFullYear();
  const { footer, logo } = content;

  return (
    <footer className="border-t border-line bg-white py-12">
      <div className="container-page grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3">
            {publicFileExists(logo) ? (
              <Image
                src={logo}
                alt="Logo Main Riang"
                width={40}
                height={40}
                className="size-10 rounded-2xl object-contain shadow-sm"
              />
            ) : (
              <span className="flex size-10 items-center justify-center rounded-2xl bg-theme text-lg font-black text-white shadow-sm">
                MR
              </span>
            )}
            <div>
              <p className="font-black tracking-[.08em] text-ink">{footer.brandTitle}</p>
              <p className="text-xs font-bold tracking-[.16em] text-muted">{footer.brandSubtitle}</p>
            </div>
          </div>
          <p className="mt-5 max-w-lg leading-7 text-muted">{footer.tagline}</p>
        </div>
        <div>
          <h3 className="font-black text-ink">{footer.quickLinksTitle}</h3>
          <div className="mt-4 grid gap-2 text-sm text-muted">
            {footer.quickLinks.map((link) => (
              <a key={link.href} href={link.href} className="hover:text-theme">
                {link.label}
              </a>
            ))}
          </div>
        </div>
        <div>
          <h3 className="font-black text-ink">{footer.branchesTitle}</h3>
          <div className="mt-4 grid gap-2 text-sm text-muted">
            {footer.branchNames.map((name) => (
              <span key={name}>{name}</span>
            ))}
          </div>
        </div>
      </div>
      <div className="container-page mt-10 border-t border-line pt-6 text-sm text-muted">
        © {year} {footer.copyright}
      </div>
    </footer>
  );
}
