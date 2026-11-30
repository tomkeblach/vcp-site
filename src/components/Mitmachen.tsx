import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { faqs } from "../content";
import { Reveal } from "./Reveal";

export function Mitmachen() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="mitmachen" className="bg-sand px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <p className="text-sm font-bold tracking-[0.18em] text-gold uppercase">Mitmachen</p>
          <h2 className="mt-3 text-4xl font-black tracking-tight text-green md:text-5xl">
            Einfach reinschnuppern
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-ink-muted">
            Dein Kind möchte Pfadfinden ausprobieren? Schreib uns einfach. Wir suchen eine passende
            Gruppe und laden euch zu einer Schnupperstunde ein. Wer danach Mitglied wird, ist bei
            allen Aktionen versichert, kann an Angeboten des ganzen Verbands teilnehmen und gehört
            zur weltweiten Pfadfinderbewegung.
          </p>
          <img
            src="/images/reinschnuppern.jpg"
            alt="Pfadfinder*innen mit Rucksäcken auf dem Weg ins Lager"
            className="mt-8 aspect-[16/10] w-full rounded-2xl object-cover"
          />
          <p className="mt-2 text-xs text-ink-muted">Foto: VCP/Benedikt Bahl</p>
        </Reveal>

        <Reveal delay={0.1}>
          <h3 className="text-2xl font-black text-green">Häufige Fragen</h3>
          <div className="mt-6 divide-y divide-sand-dark border-y border-sand-dark">
            {faqs.map((f, i) => {
              const isOpen = open === i;
              return (
                <div key={f.q}>
                  <button
                    type="button"
                    className="flex w-full items-center justify-between gap-4 py-5 text-left"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                  >
                    <span className="text-lg font-bold text-green">{f.q}</span>
                    <span className="text-gold text-2xl font-light">{isOpen ? "−" : "+"}</span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28 }}
                        className="overflow-hidden"
                      >
                        <p className="pb-5 text-base leading-relaxed text-ink-muted">
                          {f.a}
                          {"link" in f && f.link && (
                            <>
                              {" "}
                              <a
                                href={f.link.href}
                                target="_blank"
                                rel="noreferrer"
                                className="font-bold text-green underline underline-offset-4 hover:text-gold"
                              >
                                {f.link.label}
                              </a>
                            </>
                          )}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
          <a
            href="#kontakt"
            className="mt-8 inline-flex rounded-full bg-green px-6 py-3 text-base font-bold text-sand transition hover:bg-green-soft"
          >
            Jetzt Kontakt aufnehmen
          </a>
        </Reveal>
      </div>
    </section>
  );
}
