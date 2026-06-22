"use client";

import { useState } from "react";
import { Icon } from "./Icon";
import {
  kamnarstviServices,
  kominictviServices,
  zednictviServices,
  type Service,
} from "@/lib/content";

const tabs: { key: string; label: string; data: Service[]; note: string }[] = [
  {
    key: "kamnarstvi",
    label: "Kamnářství",
    data: kamnarstviServices,
    note: "Stavíme a opravujeme krby, kamna, sporáky i pece – klasickým způsobem i moderní technikou.",
  },
  {
    key: "kominictvi",
    label: "Kominictví",
    data: kominictviServices,
    note: "Kompletní péče o komín a spalinové cesty: stavba, čištění, vložkování, kontroly a posudky.",
  },
  {
    key: "zednictvi",
    label: "Zednictví",
    data: zednictviServices,
    note: "Doplňkové zednické práce, díky kterým získáte celou realizaci pod jednou střechou.",
  },
];

export function Services() {
  const [active, setActive] = useState(tabs[0].key);
  const current = tabs.find((t) => t.key === active)!;

  return (
    <section id="sluzby" className="bg-cream py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-brick">
            Naše služby
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-ink sm:text-4xl">
            Vše kolem ohně a tepla pod jednou střechou
          </h2>
          <p className="mt-4 text-lg text-ink-muted">
            Vyberte si oblast, která vás zajímá. U každé služby vás rádi nezávazně
            provedeme možnostmi.
          </p>
        </div>

        {/* tabs */}
        <div className="mt-10 flex flex-wrap gap-2">
          {tabs.map((t) => (
            <button
              key={t.key}
              type="button"
              onClick={() => setActive(t.key)}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
                active === t.key
                  ? "bg-brick text-white shadow-soft"
                  : "border border-line bg-cream-100 text-ink-muted hover:text-brick"
              }`}
              aria-pressed={active === t.key}
            >
              {t.label}
            </button>
          ))}
        </div>

        <p className="mt-6 max-w-3xl text-base text-ink-muted">{current.note}</p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {current.data.map((s) => (
            <article
              key={s.title}
              className="group rounded-2xl border border-line bg-cream-100/60 p-6 transition-all hover:-translate-y-1 hover:border-brick/40 hover:bg-white hover:shadow-card"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brick/10 text-brick transition-colors group-hover:bg-brick group-hover:text-white">
                <Icon name={s.icon} className="h-6 w-6" />
              </span>
              <h3 className="mt-5 font-serif text-lg font-semibold text-ink">
                {s.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                {s.desc}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
