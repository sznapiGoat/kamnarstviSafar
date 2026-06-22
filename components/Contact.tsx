"use client";

import { useState, type FormEvent } from "react";
import { Phone, Mail, MapPin, Send, CheckCircle2 } from "lucide-react";
import { company } from "@/lib/content";

export function Contact() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "");
    const email = String(data.get("email") || "");
    const phone = String(data.get("phone") || "");
    const message = String(data.get("message") || "");

    const subject = encodeURIComponent(`Poptávka z webu – ${name || "zájemce"}`);
    const body = encodeURIComponent(
      `Jméno: ${name}\nE-mail: ${email}\nTelefon: ${phone}\n\nZpráva:\n${message}`
    );
    window.location.href = `mailto:${company.email}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  const inputCls =
    "w-full rounded-xl border border-line bg-cream px-4 py-3 text-ink placeholder:text-ink-muted/70 outline-none transition-colors focus:border-brick focus:ring-2 focus:ring-brick/20";

  return (
    <section id="kontakt" className="bg-cream py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-brick">
            Kontakt
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-ink sm:text-4xl">
            Pojďme probrat váš krb, kamna nebo komín
          </h2>
          <p className="mt-4 text-lg text-ink-muted">
            Napište nebo zavolejte. Ozveme se zpět s návrhem řešení i orientační
            cenou – nezávazně a bez závazků.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-5">
          {/* contact details + map */}
          <div className="space-y-6 lg:col-span-2">
            <ul className="space-y-4">
              <li>
                <a
                  href={company.phoneHref}
                  className="flex items-center gap-4 rounded-2xl border border-line bg-cream-100/60 p-4 transition-colors hover:border-brick/40"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brick/10 text-brick">
                    <Phone className="h-5 w-5" strokeWidth={1.8} />
                  </span>
                  <span>
                    <span className="block text-xs uppercase tracking-wide text-ink-muted">
                      Telefon
                    </span>
                    <span className="font-semibold text-ink">{company.phone}</span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${company.email}`}
                  className="flex items-center gap-4 rounded-2xl border border-line bg-cream-100/60 p-4 transition-colors hover:border-brick/40"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brick/10 text-brick">
                    <Mail className="h-5 w-5" strokeWidth={1.8} />
                  </span>
                  <span>
                    <span className="block text-xs uppercase tracking-wide text-ink-muted">
                      E-mail
                    </span>
                    <span className="font-semibold text-ink">{company.email}</span>
                  </span>
                </a>
              </li>
              <li className="flex items-center gap-4 rounded-2xl border border-line bg-cream-100/60 p-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brick/10 text-brick">
                  <MapPin className="h-5 w-5" strokeWidth={1.8} />
                </span>
                <span>
                  <span className="block text-xs uppercase tracking-wide text-ink-muted">
                    Adresa
                  </span>
                  <span className="font-semibold text-ink">
                    {company.address.street}, {company.address.city}
                  </span>
                </span>
              </li>
            </ul>

            <div className="overflow-hidden rounded-2xl border border-line shadow-soft">
              <iframe
                title="Mapa – sídlo firmy"
                src={`https://maps.google.com/maps?q=${encodeURIComponent(
                  company.mapsQuery
                )}&output=embed`}
                width="100%"
                height="240"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block w-full"
              />
            </div>
          </div>

          {/* form */}
          <div className="lg:col-span-3">
            {sent ? (
              <div className="flex h-full flex-col items-center justify-center rounded-[2rem] border border-line bg-cream-100/60 p-10 text-center">
                <CheckCircle2 className="h-14 w-14 text-brick" strokeWidth={1.5} />
                <h3 className="mt-4 font-serif text-2xl font-semibold text-ink">
                  Děkujeme!
                </h3>
                <p className="mt-2 max-w-sm text-ink-muted">
                  Otevřeli jsme váš e-mailový klient s předvyplněnou poptávkou.
                  Stačí ji odeslat – ozveme se vám co nejdříve. Můžete nám také
                  rovnou zavolat na {company.phone}.
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="mt-6 rounded-full border border-line bg-cream px-6 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-brick hover:text-brick"
                >
                  Zpět na formulář
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="rounded-[2rem] border border-line bg-cream-100/60 p-6 shadow-soft sm:p-8"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-1.5 block text-sm font-medium text-ink"
                    >
                      Jméno a příjmení
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      className={inputCls}
                      placeholder="Jan Novák"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="phone"
                      className="mb-1.5 block text-sm font-medium text-ink"
                    >
                      Telefon
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      className={inputCls}
                      placeholder="+420 …"
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="email"
                    className="mb-1.5 block text-sm font-medium text-ink"
                  >
                    E-mail
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    className={inputCls}
                    placeholder="jan@email.cz"
                  />
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="message"
                    className="mb-1.5 block text-sm font-medium text-ink"
                  >
                    Vaše zpráva
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    className={`${inputCls} resize-y`}
                    placeholder="Popište nám prosím, o jakou službu máte zájem…"
                  />
                </div>

                <button
                  type="submit"
                  className="group mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brick px-7 py-3.5 text-base font-semibold text-white shadow-card transition-colors hover:bg-brick-dark sm:w-auto"
                >
                  Odeslat poptávku
                  <Send
                    className="h-5 w-5 transition-transform group-hover:translate-x-0.5"
                    strokeWidth={1.8}
                  />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
