import type { ComponentType } from "react";
import type { SchoolContent } from "@/lib/content/types";
import { publicFileExists } from "@/lib/server-image";
import { themeCss } from "@/lib/theme";
import {
  ArrowRight,
  Brain,
  Check,
  Heart,
  Lightbulb,
  Sparkles,
  Smile,
  Star,
  Users
} from "lucide-react";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import BranchTabs from "@/components/BranchTabs";
import RegistrationCard from "@/components/RegistrationCard";
import SchoolFooter from "@/components/SchoolFooter";
import PendaftaranFloat from "@/components/PendaftaranFloat";

const icons: Record<string, ComponentType<{ className?: string }>> = {
  Heart,
  Brain,
  Lightbulb,
  Sparkles,
  Smile,
  Star,
  Users
};

const eyebrow = "text-sm font-black uppercase tracking-[.16em] text-eyebrow";
const h2Class = "mt-3 text-4xl font-black tracking-tight text-ink sm:text-5xl";

export default function SchoolLanding({ content }: { content: SchoolContent }) {
  const {
    theme,
    hero,
    registration,
    branches,
    about,
    vision,
    trilogi,
    approaches,
    programs,
    reasons,
    testimonials,
    gallery,
    contact,
    float
  } = content;

  return (
    <div className="theme-scope">
      <style>{themeCss(theme)}</style>
      <Navbar content={content} />
      <main>
        <section id="pendaftaran" className="py-6 sm:py-6">
          <div className="container-page">
            <div className="mx-auto max-w-3xl text-center">
              <p className={eyebrow}>{registration.eyebrow}</p>
              <h2 className={h2Class}>
                {registration.title} <span className="text-theme">{registration.highlight}</span>
              </h2>
              <p className="mt-4 text-muted">{registration.description}</p>
            </div>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {registration.items.map((item) => (
                <RegistrationCard key={item.title} item={item} />
              ))}
            </div>
          </div>
        </section>

        <section id="cabang" className="bg-theme-soft/20 py-6 sm:py-6">
          <div className="container-page">
            <div className="mx-auto max-w-3xl text-center">
              <p className={eyebrow}>{branches.eyebrow}</p>
              <h2 className={h2Class}>{branches.title}</h2>
              <p className="mt-4 text-muted">{branches.description}</p>
            </div>
            <div className="mt-10">
              <BranchTabs
                branches={branches.items}
                schoolName={content.shortLabel}
                labels={branches.label}
                photoExists={Object.fromEntries(
                  branches.items.map((branch) => [branch.id, publicFileExists(branch.photo)])
                )}
              />
            </div>
          </div>
        </section>

        <section className={`${theme.heroClass} relative overflow-hidden`}>
          <div className="container-page grid min-h-[calc(100svh-72px)] items-center gap-10 py-6 lg:grid-cols-[1.02fr_.98fr] lg:py-6">
            <div className="reveal">
              <span className="inline-flex items-center gap-2 rounded-full border border-theme/20 bg-white/80 px-4 py-2 text-xs font-black uppercase tracking-[.16em] text-theme">
                <Sparkles className="size-4" />
                {hero.badge}
              </span>
              <h1 className="mt-6 max-w-3xl text-5xl font-black leading-[.98] tracking-[-.045em] text-ink">
                {hero.title} <span className="text-theme">{hero.titleAccent}</span>
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-8 text-muted sm:text-lg">
                {hero.description}
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={hero.primaryCta.href}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-theme px-6 py-3.5 font-bold text-white transition hover:-translate-y-0.5 hover:bg-theme-dark"
                >
                  {hero.primaryCta.label} <ArrowRight className="size-4" />
                </a>
                <a
                  href={hero.secondaryCta.href}
                  className="inline-flex items-center justify-center rounded-full border border-theme/20 bg-white px-6 py-3.5 font-bold text-theme transition hover:-translate-y-0.5 hover:bg-theme-soft/50"
                >
                  {hero.secondaryCta.label}
                </a>
              </div>
              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-muted">
                {hero.highlights.map((item) => (
                  <span key={item} className="inline-flex items-center gap-2">
                    <Check className="size-4 text-theme" /> {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="reveal lg:pl-8">
              <div
                className={`relative min-h-[440px] overflow-hidden rounded-[2.5rem] border border-white/70 shadow-[0_30px_80px_rgba(60,34,90,.12)] sm:min-h-[540px] ${publicFileExists(hero.image) ? "" : "placeholder-image p-6"
                  }`}
              >
                {publicFileExists(hero.image) && (
                  <Image
                    src={hero.image}
                    alt={`Suasana belajar di ${content.shortLabel}`}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                )}
                <div className="absolute left-6 top-6 rounded-2xl bg-white/85 p-4 shadow-lg backdrop-blur">
                  <p className="text-xs font-black uppercase tracking-[.16em] text-muted">
                    {hero.imageTopTag}
                  </p>
                  <p className="mt-1 font-black text-ink">{hero.imageTopTitle}</p>
                </div>
                <div className="absolute bottom-7 left-7 right-7 rounded-[1.5rem] bg-white/85 p-5 shadow-xl backdrop-blur">
                  <div className="flex items-center gap-3">
                    <span className="flex size-12 items-center justify-center rounded-2xl bg-theme-soft text-2xl">
                      {hero.imageCardEmoji}
                    </span>
                    <div>
                      <p className="font-black text-ink">{hero.imageCardTitle}</p>
                      {!publicFileExists(hero.image) && (
                        <p className="text-sm text-muted">Ganti dengan foto asli di {hero.image}</p>
                      )}
                    </div>
                  </div>
                </div>
                <div className="absolute right-7 top-1/2 flex size-20 -translate-y-1/2 items-center justify-center rounded-full bg-accent text-4xl shadow-xl">
                  {hero.imageFloatingEmoji}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="about"
          className="py-6 sm:py-6"
          style={{ background: "var(--theme-primary-soft)" }}
        >
          <div className="container-page grid gap-12 lg:grid-cols-[.9fr_1.1fr] lg:items-center">
            <div>
              <p className={eyebrow}>{about.eyebrow}</p>
              <h2 className={h2Class}>{about.title}</h2>
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph} className="mt-4 leading-8 text-muted first:mt-6">
                  {paragraph}
                </p>
              ))}
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {about.cards.map((card) => (
                <div
                  key={card.title}
                  className="rounded-3xl border border-line bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="flex items-center gap-4">
                    <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-white text-2xl shadow-sm">
                      {card.icon}
                    </span>
                    <h3 className="font-black text-ink">{card.title}</h3>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-muted">{card.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="visi-misi" className={`${theme.patternClass} py-6 sm:py-6`}>
          <div className="container-page">
            <div className="mx-auto max-w-3xl text-center">
              <p className={eyebrow}>{vision.eyebrow}</p>
              <h2 className={h2Class}>{vision.title}</h2>
            </div>
            <div className="mt-12 grid gap-6 lg:grid-cols-[.8fr_1.2fr]">
              <div className="rounded-[2rem] bg-theme p-8 text-white shadow-xl">
                <p className="text-2xl font-black uppercase tracking-[.16em] text-white/85">
                  {vision.visionLabel}
                </p>
                <h3 className="mt-4 text-3xl font-black">{vision.visionTitle}</h3>
                <p className="mt-4 text-xl font-black">&ldquo;{vision.visionText}&rdquo;</p>
              </div>
              <div className="rounded-[2rem] border border-line bg-white p-8">
                <p className="text-2xl font-black uppercase tracking-[.16em] text-theme">
                  {vision.missionLabel}
                </p>
                <div className="mt-6 space-y-4">
                  {vision.missions.map((mission, i) => (
                    <div key={mission} className="flex gap-4 rounded-2xl bg-cream p-4">
                      <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-theme-soft text-sm font-black text-theme">
                        {i + 1}
                      </span>
                      <p className="font-semibold text-ink/80">{mission}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="trilogi" className="py-6 sm:py-6" style={{ background: "var(--theme-primary-soft)" }}>
          <div className="container-page">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className={eyebrow}>{trilogi.eyebrow}</p>
                <h2 className={h2Class}>{trilogi.title}</h2>
              </div>
            </div>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {trilogi.items.map((item) => (
                <article
                  key={item.number}
                  className="group rounded-[2rem] border border-line bg-white p-7 transition hover:-translate-y-2 hover:shadow-xl"
                >
                  <span className="text-5xl font-black text-theme/25">{item.number}</span>
                  <h3 className="mt-8 text-2xl font-black text-ink">{item.title}</h3>
                  <p className="mt-3 leading-7 text-muted">{item.description}</p>
                  <div className="mt-8 h-1 w-12 rounded-full bg-accent transition-all group-hover:w-20" />
                </article>
              ))}
            </div>
          </div>
        </section>

        {approaches.map((approach, i) => {
          const Icon = icons[approach.icon] ?? Lightbulb;
          const imageExists = publicFileExists(approach.image);
          return (
            <section
              key={approach.title}
              id={`core-approach-${i + 1}`}
              className={`${i % 2 === 0 ? "bg-white" : ""} py-20 sm:py-12`}
              style={i % 2 === 1 ? { background: "var(--theme-primary-soft)" } : undefined}
            >
              <div className="container-page grid gap-12 lg:grid-cols-2 lg:items-center">
                <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="flex items-center gap-3">
                    <span className="flex size-12 items-center justify-center rounded-2xl bg-theme-soft text-theme">
                      <Icon className="size-6" />
                    </span>
                    <h2 className="text-4xl font-black tracking-tight text-ink sm:text-5xl">
                      {approach.title}
                    </h2>
                  </div>
                  <p className="mt-5 leading-8 text-muted">{approach.description}</p>
                  <ul className="mt-6 space-y-3">
                    {approach.details.map((detail) => (
                      <li key={detail} className="flex gap-3 text-sm font-semibold text-ink/80">
                        <Check className="mt-0.5 size-4 shrink-0 text-theme" /> {detail}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className={i % 2 === 1 ? "lg:order-1" : ""}>
                  <div
                    className={`relative min-h-[320px] overflow-hidden rounded-[2.5rem] border border-white/70 shadow-[0_30px_80px_rgba(60,34,90,.12)] sm:min-h-[420px] ${imageExists ? "" : "placeholder-image p-6"
                      }`}
                  >
                    {imageExists && (
                      <Image
                        src={approach.image}
                        alt={approach.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover"
                      />
                    )}
                  </div>
                </div>
              </div>
            </section>
          );
        })}

        <section
          id="school-program"
          className="py-6 sm:py-6"
          style={{ background: "var(--theme-primary-soft)" }}
        >
          <div className="container-page">
            <div className="mx-auto max-w-3xl text-center">
              <p className={eyebrow}>{programs.eyebrow}</p>
              <h2 className={h2Class}>{programs.title}</h2>
            </div>
            <div className="mt-10 grid gap-5 lg:grid-cols-3">
              {programs.items.map((program, i) => (
                <article
                  key={program.title}
                  className="rounded-[2rem] border border-line bg-white p-7"
                >
                  <span className="rounded-full bg-accent px-3 py-1 text-xs font-black uppercase tracking-wider text-white">
                    0{i + 1}
                  </span>
                  <h3 className="mt-6 text-2xl font-black text-ink">{program.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-muted">{program.description}</p>
                  <ul className="mt-6 space-y-3">
                    {program.items.map((item) => (
                      <li key={item} className="flex gap-3 text-sm font-semibold text-ink/80">
                        <Check className="mt-0.5 size-4 shrink-0 text-theme" /> {item}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white py-6 sm:py-6">
          <div className="container-page">
            <div className="mx-auto max-w-3xl text-center">
              <p className={eyebrow}>{reasons.eyebrow}</p>
              <h2 className={h2Class}>{reasons.title}</h2>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {reasons.items.map((reason) => {
                const Icon = icons[reason.icon] ?? Sparkles;
                return (
                  <div
                    key={reason.title}
                    className="rounded-3xl border border-line bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div className="flex items-center gap-3">
                      <Icon className="size-7 shrink-0 text-theme" />
                      <h3 className="font-black text-ink">{reason.title}</h3>
                    </div>
                    <p className="mt-2 text-sm leading-6 text-muted">{reason.text}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section id="testimoni" className="py-6 sm:py-6" style={{ background: "var(--theme-primary-soft)" }}>
          <div className="container-page">
            <div className="mx-auto max-w-3xl text-center">
              <p className={eyebrow}>{testimonials.eyebrow}</p>
              <h2 className={h2Class}>{testimonials.title}</h2>
              <p className="mt-4 text-muted">{testimonials.description}</p>
            </div>
            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {testimonials.items.map((item, index) => {
                const hasPhoto = publicFileExists(item.photo);
                const initial = item.parentName.trim().charAt(0).toUpperCase();
                return (
                  <figure
                    key={`${item.parentName}-${index}`}
                    className="flex flex-col rounded-[2rem] border border-line bg-white p-7 transition hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div className="flex flex-col items-center text-center">
                      {hasPhoto ? (
                        <Image
                          src={item.photo}
                          alt={`Foto ${item.parentName}`}
                          width={80}
                          height={80}
                          className="size-20 rounded-full border-4 border-theme-soft object-cover"
                        />
                      ) : (
                        <span className="flex size-20 items-center justify-center rounded-full bg-theme-soft text-3xl text-theme">
                          {/^[A-Za-z0-9]$/.test(initial) ? initial : "👤"}
                        </span>
                      )}
                      <figcaption className="mt-4">
                        <p className="font-black text-ink">{item.parentName}</p>
                        <p className="mt-1 text-sm font-semibold text-theme">
                          Orang tua dari {item.childName}
                        </p>
                      </figcaption>
                    </div>
                    <blockquote className="mt-5 flex-1 border-t border-line pt-5 text-sm leading-7 text-muted">
                      “{item.message}”
                    </blockquote>
                    <div className="mt-5 flex gap-1 text-theme">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="size-4 fill-current" />
                      ))}
                    </div>
                  </figure>
                );
              })}
            </div>
          </div>
        </section>

        <section id="gallery" className="bg-white py-6 sm:py-6">
          <div className="container-page">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className={eyebrow}>{gallery.eyebrow}</p>
                <h2 className={h2Class}>{gallery.title}</h2>
              </div>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {gallery.items.map((item, i) => {
                const photoExists = publicFileExists(item.photo);
                return (
                  <div
                    key={`${item.title}-${i}`}
                    className={`relative flex min-h-64 items-end overflow-hidden rounded-[1.75rem] ${photoExists ? "" : "placeholder-image p-5"
                      } ${i === 0 ? "sm:row-span-2 sm:min-h-full" : ""}`}
                  >
                    {photoExists && (
                      <Image
                        src={item.photo}
                        alt={item.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition duration-500 hover:scale-105"
                      />
                    )}
                    <div className="relative z-10 w-full rounded-2xl bg-white/85 p-4 backdrop-blur">
                      <p className="font-black text-ink">{item.title}</p>
                      {!photoExists && (
                        <p className="mt-1 text-xs text-muted">PLACEHOLDER FOTO</p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section id="contact" className="py-6 sm:py-6" style={{ background: "var(--theme-primary-soft)" }}>
          <div className="container-page">
            <div className="overflow-hidden rounded-[2.5rem] bg-theme p-8 text-white shadow-2xl sm:p-12 lg:p-16">
              <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
                <div>
                  <span className="inline-flex rounded-full bg-white/10 px-4 py-2 text-xs font-black uppercase tracking-[.16em] text-theme-soft">
                    {contact.badge}
                  </span>
                  <h2 className="mt-5 max-w-3xl text-4xl font-black tracking-tight sm:text-5xl">
                    {contact.title}
                  </h2>
                  <p className="mt-5 max-w-2xl text-lg leading-8 text-white/85">
                    {contact.description}
                  </p>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                  <a
                    href={contact.primaryCta.href}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 font-bold text-theme"
                  >
                    {contact.primaryCta.label} <ArrowRight className="size-4" />
                  </a>
                  <a
                    href={contact.secondaryCta.href}
                    className="inline-flex items-center justify-center rounded-full border border-white/30 px-6 py-3.5 font-bold text-white hover:bg-white/10"
                  >
                    {contact.secondaryCta.label}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SchoolFooter content={content} />

      <PendaftaranFloat label={float.registrationLabel} />
    </div>
  );
}
