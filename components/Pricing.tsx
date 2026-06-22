import { ArrowRight, Info } from "lucide-react";
import { priceList } from "@/lib/content";

export function Pricing() {
  return (
    <section id="cenik" className="bg-cream-100 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-brick">
              Ceník
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-ink sm:text-4xl">
              Ceník kominických prací
            </h2>
            <p className="mt-4 text-lg text-ink-muted">
              Přehled cen nejčastějších úkonů. Ceny kamnářských a zednických
              prací stanovujeme individuálně podle rozsahu zakázky – ozvěte se
              nám pro nezávaznou kalkulaci.
            </p>

            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-line bg-cream p-4">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-brick" strokeWidth={1.8} />
              <p className="text-sm text-ink-muted">
                Uvedené ceny jsou orientační. Konečná cena závisí na typu paliva,
                stavu komína a dopravní vzdálenosti.
              </p>
            </div>

            <a
              href="#kontakt"
              className="group mt-8 inline-flex items-center gap-2 rounded-full bg-brick px-7 py-3.5 text-base font-semibold text-white shadow-card transition-colors hover:bg-brick-dark"
            >
              Chci cenovou nabídku
              <ArrowRight
                className="h-5 w-5 transition-transform group-hover:translate-x-0.5"
                strokeWidth={1.8}
              />
            </a>
          </div>

          <div className="rounded-[2rem] border border-line bg-cream p-2 shadow-card">
            <ul>
              {priceList.map((item, i) => (
                <li
                  key={item.label}
                  className={`flex items-center justify-between gap-4 px-5 py-5 ${
                    i !== priceList.length - 1 ? "border-b border-line" : ""
                  }`}
                >
                  <span className="text-base text-ink">{item.label}</span>
                  <span className="whitespace-nowrap font-serif text-lg font-semibold text-brick">
                    {item.price}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
