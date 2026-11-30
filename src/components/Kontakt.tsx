import { useState, type FormEvent } from "react";
import { Reveal } from "./Reveal";

const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as string | undefined;
const contactEmail =
  (import.meta.env.VITE_CONTACT_EMAIL as string | undefined) || "hallo@pfadfinder-hassloch.de";

type Status = "idle" | "loading" | "ok" | "error";

export function Kontakt() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    if (!accessKey) {
      const subject = encodeURIComponent("Schnupperanfrage Stamm Hasalaha");
      const body = encodeURIComponent(
        `Name: ${data.get("name")}\nE-Mail: ${data.get("email")}\nTelefon: ${data.get("phone") || "—"}\nAlter des Kindes: ${data.get("age") || "—"}\n\n${data.get("message")}`,
      );
      window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
      return;
    }

    setStatus("loading");
    data.append("access_key", accessKey);
    data.append("subject", "Neue Anfrage – Stamm Hasalaha");
    data.append("from_name", "Website Stamm Hasalaha");

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: data,
      });
      const json = (await res.json()) as { success?: boolean };
      if (!res.ok || !json.success) throw new Error("send failed");
      setStatus("ok");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="kontakt" className="bg-sand-dark px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
        <Reveal>
          <p className="text-sm font-bold tracking-[0.18em] text-gold uppercase">Kontakt</p>
          <h2 className="mt-3 text-4xl font-black tracking-tight text-green md:text-5xl">
            Schreib uns
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-ink-muted">
            Du hast Fragen zu den Gruppenstunden, zum Schnuppern oder zu unseren Lagern? Schreib uns
            – wir melden uns so schnell wie möglich.
          </p>
          <dl className="mt-8 space-y-4 text-base">
            <div>
              <dt className="font-bold text-green">E-Mail</dt>
              <dd>
                <a href={`mailto:${contactEmail}`} className="text-ink-muted hover:text-green">
                  {contactEmail}
                </a>
              </dd>
            </div>
            <div>
              <dt className="font-bold text-green">Gruppenstunden</dt>
              <dd className="text-ink-muted">
                Paulusheim
                <br />
                Martin-Luther-Straße 33
                <br />
                67454 Haßloch
              </dd>
            </div>
          </dl>
        </Reveal>

        <Reveal delay={0.1}>
          {status === "ok" ? (
            <div className="bg-sand flex min-h-72 flex-col justify-center rounded-2xl p-8 md:p-10">
              <p className="text-2xl font-black text-green">Danke für deine Nachricht!</p>
              <p className="mt-3 text-ink-muted">Wir melden uns so bald wie möglich bei dir.</p>
              <button
                type="button"
                className="mt-6 self-start font-bold text-gold underline-offset-4 hover:underline"
                onClick={() => setStatus("idle")}
              >
                Weitere Nachricht schreiben
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="bg-sand grid gap-4 rounded-2xl p-6 md:p-8">
              {/* Honeypot gegen Spam-Bots: für Menschen unsichtbar, Web3Forms verwirft ausgefüllte Anfragen */}
              <input
                type="checkbox"
                name="botcheck"
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />
              <label className="grid gap-1.5">
                <span className="text-sm font-bold text-green">Name</span>
                <input
                  required
                  name="name"
                  className="rounded-xl border border-sand-dark bg-white px-4 py-3 outline-none focus:border-green"
                />
              </label>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="grid gap-1.5">
                  <span className="text-sm font-bold text-green">E-Mail</span>
                  <input
                    required
                    type="email"
                    name="email"
                    className="rounded-xl border border-sand-dark bg-white px-4 py-3 outline-none focus:border-green"
                  />
                </label>
                <label className="grid gap-1.5">
                  <span className="text-sm font-bold text-green">Telefon (optional)</span>
                  <input
                    name="phone"
                    type="tel"
                    className="rounded-xl border border-sand-dark bg-white px-4 py-3 outline-none focus:border-green"
                  />
                </label>
              </div>
              <label className="grid gap-1.5">
                <span className="text-sm font-bold text-green">Alter deines Kindes (optional)</span>
                <input
                  name="age"
                  className="rounded-xl border border-sand-dark bg-white px-4 py-3 outline-none focus:border-green"
                />
              </label>
              <label className="grid gap-1.5">
                <span className="text-sm font-bold text-green">Nachricht</span>
                <textarea
                  required
                  name="message"
                  rows={5}
                  className="resize-y rounded-xl border border-sand-dark bg-white px-4 py-3 outline-none focus:border-green"
                />
              </label>
              {status === "error" && (
                <p className="text-sm font-bold text-signal">
                  Das hat leider nicht geklappt. Bitte versuch es noch einmal oder schreib direkt an{" "}
                  {contactEmail}.
                </p>
              )}
              <button
                type="submit"
                disabled={status === "loading"}
                className="mt-2 rounded-full bg-green px-6 py-3 text-base font-bold text-sand transition hover:bg-green-soft disabled:opacity-60"
              >
                {status === "loading" ? "Senden…" : "Nachricht senden"}
              </button>
              {accessKey && (
                <p className="text-xs text-ink-muted">
                  Deine Angaben werden über den Dienst Web3Forms (Server in den USA) an uns
                  übermittelt. Mehr dazu in der Datenschutzerklärung.
                </p>
              )}
              {!accessKey && (
                <p className="text-xs text-ink-muted">
                  Beim Absenden öffnet sich dein E-Mail-Programm mit einer vorbereiteten Nachricht.
                </p>
              )}
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
