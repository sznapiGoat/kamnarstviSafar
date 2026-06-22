import Image from "next/image";
import { gallery, unsplash } from "@/lib/content";

export function Gallery() {
  return (
    <section id="galerie" className="bg-cream py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-brick">
            Galerie
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-ink sm:text-4xl">
            Teplo, které vydrží generace
          </h2>
          <p className="mt-4 text-lg text-ink-muted">
            Ukázky atmosféry krbů a kamen. Konkrétní realizace rádi probereme
            osobně podle vašeho prostoru a přání.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {gallery.map((g, i) => (
            <div
              key={g.id}
              className={`group relative overflow-hidden rounded-2xl ring-1 ring-line ${
                i === 0 || i === 5
                  ? "col-span-2 aspect-4/3"
                  : "aspect-square"
              }`}
            >
              <Image
                src={unsplash(g.id, 700)}
                alt={g.alt}
                fill
                sizes="(max-width: 640px) 50vw, 25vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
