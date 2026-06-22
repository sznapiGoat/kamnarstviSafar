import Image from "next/image";
import { Phone, Mail, MapPin } from "lucide-react";
import { company, navLinks } from "@/lib/content";

export function Footer() {
  return (
    <footer className="border-t border-line bg-cream-200">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-3">
            <Image
              src="/erb.png"
              alt="Erb firmy Michal Šafář"
              width={44}
              height={44}
              className="h-11 w-11 object-contain"
            />
            <span className="flex flex-col leading-tight">
              <span className="font-serif text-base font-semibold text-ink">
                {company.owner}
              </span>
              <span className="text-[11px] uppercase tracking-[0.18em] text-ink-muted">
                Kamnářství · Kominictví
              </span>
            </span>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-muted">
            {company.tagline}
          </p>
        </div>

        <div>
          <h3 className="font-serif text-sm font-semibold uppercase tracking-wide text-ink">
            Navigace
          </h3>
          <ul className="mt-4 space-y-2">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="text-sm text-ink-muted transition-colors hover:text-brick"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-serif text-sm font-semibold uppercase tracking-wide text-ink">
            Kontakt
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-ink-muted">
            <li>
              <a
                href={company.phoneHref}
                className="flex items-center gap-2 transition-colors hover:text-brick"
              >
                <Phone className="h-4 w-4 text-brick" strokeWidth={1.8} />
                {company.phone}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${company.email}`}
                className="flex items-center gap-2 transition-colors hover:text-brick"
              >
                <Mail className="h-4 w-4 text-brick" strokeWidth={1.8} />
                {company.email}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brick" strokeWidth={1.8} />
              <span>
                {company.address.street}
                <br />
                {company.address.city}
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-5 py-5 text-xs text-ink-muted sm:flex-row sm:px-8">
          <p>
            © {new Date().getFullYear()} {company.owner} – Kamnářství &amp;
            Kominictví. Všechna práva vyhrazena.
          </p>
          <p>Tradice od roku {company.founded}.</p>
        </div>
      </div>
    </footer>
  );
}
