import { Reveal } from "./Reveal";

const points = [
  "mit Freund*innen spielen, lachen und unterwegs sein",
  "die Natur entdecken und lernen, sie zu schützen",
  "am Lagerfeuer singen und im Zelt übernachten",
  "Verantwortung übernehmen und gemeinsam entscheiden",
];

export function Pfadfinden() {
  return (
    <section id="pfadfinden" className="bg-sand px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <p className="text-sm font-bold tracking-[0.18em] text-gold uppercase">Was ist Pfadfinden?</p>
          <h2 className="mt-3 text-4xl font-black tracking-tight text-green md:text-5xl">
            Abenteuer, Gemeinschaft, Verantwortung
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-ink-muted">
            Pfadfinden ist mehr als ein Hobby: Es ist die größte Jugendbewegung der Welt. Kinder und
            Jugendliche treffen sich in kleinen, festen Gruppen, erleben Natur und Freundschaft und
            wachsen an neuen Herausforderungen. Meistens direkt vor der Haustür, manchmal auch auf
            Fahrten und Lagern weiter weg.
          </p>
          <ul className="mt-8 space-y-3">
            {points.map((p) => (
              <li key={p} className="flex gap-3 text-base font-medium text-ink md:text-lg">
                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-gold" />
                {p}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.12} className="relative">
          <img
            src="/images/abenteuer.jpg"
            alt="Gemeinsam unterwegs"
            className="aspect-[4/3] w-full rounded-2xl object-cover object-center"
          />
          <p className="mt-3 text-xs text-ink-muted">Foto: VCP</p>
        </Reveal>
      </div>
    </section>
  );
}
