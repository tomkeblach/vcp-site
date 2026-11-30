import { stufen } from "../content";
import { Reveal } from "./Reveal";

export function Stamm() {
  return (
    <section id="stamm" className="bg-green text-sand px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="text-sm font-bold tracking-[0.18em] text-gold uppercase">Unser Stamm</p>
          <h2 className="mt-3 max-w-2xl text-4xl font-black tracking-tight md:text-5xl">
            Hasalaha – Pfadfinden in Haßloch seit 1976
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-sand/85">
            Unser Name ist der älteste bekannte Name von Haßloch: „Hasalaha“, erstmals 773
            erwähnt, ist Althochdeutsch und bedeutet so viel wie „Bach, der durch Haselgebüsch
            fließt“.
          </p>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-sand/85">
            Bei uns sind rund 60 Kinder, Jugendliche und junge Erwachsene aus Haßloch und den
            Nachbarorten aktiv. Je nach Alter gehört dein Kind zu einer von drei Altersstufen. Die
            Gruppen treffen sich einmal pro Woche im Paulusheim, bei schönem Wetter auch im Wald.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {stufen.map((s, i) => (
            <Reveal key={s.name} delay={i * 0.08}>
              <article>
                <img src={s.image} alt="" className="aspect-[4/3] w-full rounded-2xl object-cover" />
                <p className="mt-4 text-sm font-bold tracking-wide text-gold">{s.age}</p>
                <h3 className="mt-1 text-2xl font-black">{s.name}</h3>
                <p className="mt-2 text-base leading-relaxed text-sand/80">{s.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
