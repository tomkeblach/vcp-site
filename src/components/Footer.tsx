import { useState } from "react";
import { datenschutz, impressum } from "../content";
import { LegalModal } from "./LegalModal";

export function Footer() {
  const [legal, setLegal] = useState<"impressum" | "datenschutz" | null>(null);

  return (
    <footer className="bg-green-deep px-5 py-12 text-sand md:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-2xl font-black">Stamm Hasalaha</p>
          <p className="mt-2 max-w-sm text-sand/70">
            VCP Haßloch · Verband Christlicher Pfadfinder*innen
            <br />
            Teil des Gau Neuburgund
          </p>
          <p className="mt-4 text-xs text-sand/50">
            Fotos: VCP / Florian Trykowski, Benedikt Bahl, Mona Tarrey u. a.
          </p>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-bold">
          <button type="button" className="hover:text-gold" onClick={() => setLegal("impressum")}>
            Impressum
          </button>
          <button type="button" className="hover:text-gold" onClick={() => setLegal("datenschutz")}>
            Datenschutz
          </button>
          <a href="https://www.vcp.de/" target="_blank" rel="noreferrer" className="hover:text-gold">
            VCP
          </a>
          <a
            href="https://www.vcp-gnb.de/"
            target="_blank"
            rel="noreferrer"
            className="hover:text-gold"
          >
            Gau Neuburgund
          </a>
        </div>
      </div>

      <LegalModal
        open={legal === "impressum"}
        title="Impressum"
        body={impressum}
        onClose={() => setLegal(null)}
      />
      <LegalModal
        open={legal === "datenschutz"}
        title="Datenschutz"
        body={datenschutz}
        onClose={() => setLegal(null)}
      />
    </footer>
  );
}
