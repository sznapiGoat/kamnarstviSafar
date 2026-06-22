import Image from "next/image";
import { Check } from "lucide-react";
import { aboutText, aboutImage, company, unsplash } from "@/lib/content";

const highlights = [
  "Litinové i plechové krbové vložky a náhradní díly",
  "Kachle mnoha druhů, vzorů i barev na míru",
  "Repliky podle starých historických kachlů",
  "Klasické řemeslo i moderní technika",
];

export function About() {
  return (
    <section id="o-nas" className="bg-cream-100 py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
        <div className="relative order-last lg:order-first">
          <div className="relative aspect-4/3 overflow-hidden rounded-[2rem] shadow-card ring-1 ring-line">
            <Image
              src={unsplash(aboutImage, 900)}
              alt="Detail řemeslné práce u kamen"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -right-3 -top-5 rounded-2xl bg-brick px-6 py-4 text-center text-white shadow-card sm:-right-6">
            <p className="font-serif text-3xl font-semibold leading-none">
              {company.founded}
            </p>
            <p className="mt-1 text-xs uppercase tracking-[0.16em] text-white/80">
              založeno
            </p>
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-brick">
            O nás
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-ink sm:text-4xl">
            Historie firmy, která sahá hluboko do minulosti
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-ink-muted">
            {aboutText}
          </p>

          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {highlights.map((h) => (
              <li key={h} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brick/10 text-brick">
                  <Check className="h-4 w-4" strokeWidth={2.2} />
                </span>
                <span className="text-sm text-ink">{h}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
