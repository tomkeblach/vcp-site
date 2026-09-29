import { Reveal } from "./Reveal";

export function Vertrauen() {
  return (
    <section className="relative overflow-hidden bg-green-deep px-5 py-20 text-sand md:px-8 md:py-24">
      <img
        src="/images/natur.jpg"
        alt=""
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-25"
      />
      <div className="absolute inset-0 bg-green-deep/70" />
      <div className="relative mx-auto max-w-3xl text-center">
        <Reveal>
          <h2 className="text-3xl font-black tracking-tight md:text-4xl">
            Geschult. Ehrenamtlich. Teil von etwas Größerem.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-sand/85">
            Unser Stamm wird von engagierten Gruppenleiter*innen getragen – mit Ausbildung und
            Verantwortung fürs Kindeswohl. Wir gehören zum{" "}
            <a
              href="https://www.vcp-gnb.de/"
              target="_blank"
              rel="noreferrer"
              className="font-bold text-gold underline-offset-4 hover:underline"
            >
              Gau Neuburgund
            </a>{" "}
            und zum{" "}
            <a
              href="https://www.vcp.de/"
              target="_blank"
              rel="noreferrer"
              className="font-bold text-gold underline-offset-4 hover:underline"
            >
              Verband Christlicher Pfadfinder*innen
            </a>
            .
          </p>
        </Reveal>
      </div>
    </section>
  );
}
