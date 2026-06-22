import Image from "next/image";
import { Phone, ArrowRight, ShieldCheck } from "lucide-react";
import { company, heroImage, unsplash } from "@/lib/content";

export function Hero() {
  const years = new Date().getFullYear() - company.founded;

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-cream pt-28 pb-16 sm:pt-32 lg:pb-24"
    >
      {/* warm decorative glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 right-0 h-[28rem] w-[28rem] rounded-full bg-ember/15 blur-3xl"
      />

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
        <div className="animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-cream-100 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-brick">
            <ShieldCheck className="h-4 w-4" strokeWidth={1.8} />
            Rodinná tradice od roku {company.founded}
          </span>

          <h1 className="mt-6 font-serif text-4xl font-semibold leading-[1.05] text-ink sm:text-5xl lg:text-6xl">
            Krby, kachlová kamna
            <span className="text-brick"> a komíny</span> s duší řemesla.
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-muted">
            Stavíme, opravujeme a restaurujeme krby, kamna a sporáky. Postaráme
            se i o váš komín – od vložkování přes čištění až po revize. Vše od
            návrhu po konečnou realizaci.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#kontakt"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-brick px-7 py-3.5 text-base font-semibold text-white shadow-card transition-colors hover:bg-brick-dark"
            >
              Nezávazná poptávka
              <ArrowRight
                className="h-5 w-5 transition-transform group-hover:translate-x-0.5"
                strokeWidth={1.8}
              />
            </a>
            <a
              href={company.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-line bg-cream px-7 py-3.5 text-base font-semibold text-ink transition-colors hover:border-brick hover:text-brick"
            >
              <Phone className="h-5 w-5 text-brick" strokeWidth={1.8} />
              {company.phone}
            </a>
          </div>

          <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-4 border-t border-line pt-6">
            <div>
              <dt className="text-3xl font-semibold text-ink">{years}+</dt>
              <dd className="text-sm text-ink-muted">let zkušeností</dd>
            </div>
            <div>
              <dt className="text-3xl font-semibold text-ink">A&nbsp;–&nbsp;Z</dt>
              <dd className="text-sm text-ink-muted">od návrhu po realizaci</dd>
            </div>
            <div>
              <dt className="text-3xl font-semibold text-ink">100%</dt>
              <dd className="text-sm text-ink-muted">na míru zákazníkovi</dd>
            </div>
          </dl>
        </div>

        <div className="relative animate-fade-up [animation-delay:120ms]">
          <div className="relative aspect-4/5 overflow-hidden rounded-[2rem] shadow-card ring-1 ring-line sm:aspect-square lg:aspect-4/5">
            <Image
              src={unsplash(heroImage, 1000)}
              alt="Útulný interiér s rozehřátým krbem"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          {/* floating chimney-sweep mascot card */}
          <div className="absolute -bottom-5 -left-3 flex items-center gap-3 rounded-2xl border border-line bg-cream/95 p-3 pr-5 shadow-card backdrop-blur sm:-left-6">
            <Image
              src="/kominik.png"
              alt="Maskot kominíka"
              width={48}
              height={86}
              className="h-16 w-auto object-contain"
            />
            <div className="leading-tight">
              <p className="font-serif text-sm font-semibold text-ink">
                Kominík pro štěstí
              </p>
              <p className="text-xs text-ink-muted">
                Revize a čištění spalinových cest
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
