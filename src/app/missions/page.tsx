import type { Metadata } from "next";
import {
  CADRE_LEGAL,
  CSN,
  LOI_26_031,
  MISSIONS_CSN,
} from "@/lib/content";

export const metadata: Metadata = {
  title: "Missions et attributions",
  description: `Missions et attributions du ${CSN.nom} conformément à la Loi n° 26/031 du 06 août 2026.`,
};

export default function MissionsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <h1 className="font-display text-4xl font-semibold text-primary">
        Missions et attributions
      </h1>

      {/* Cadre légal */}
      <section className="mt-8 rounded-[2px] border border-ink/10 bg-white p-6">
        <h2 className="font-display text-xl font-semibold text-primary">
          Cadre légal
        </h2>
        <ul className="mt-3 space-y-2 text-sm text-ink/80">
          <li>
            <strong>{LOI_26_031.reference}</strong> — {LOI_26_031.objet},{" "}
            {LOI_26_031.journalOfficiel.toLowerCase()}.
          </li>
          <li>{LOI_26_031.entreEnVigueur}</li>
          <li>{LOI_26_031.conformite}</li>
          <li>{LOI_26_031.abrogation}</li>
        </ul>
      </section>

      {/* Rôle du CSN */}
      <section className="mt-10">
        <h2 className="font-display text-2xl font-semibold text-primary">
          Rôle du {CSN.nom}
        </h2>
        <p className="mt-3 text-ink/75">
          Aux termes de la {CADRE_LEGAL.loi}, le {CSN.nom} est{" "}
          {CADRE_LEGAL.resume.charAt(0).toLowerCase() +
            CADRE_LEGAL.resume.slice(1)}
        </p>
        <ol className="mt-6 space-y-4">
          {MISSIONS_CSN.map((m, i) => (
            <li
              key={m.titre}
              className="flex gap-5 rounded-[2px] border border-ink/10 bg-white p-5"
            >
              <span className="font-display text-2xl font-semibold text-accent">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-display text-lg font-semibold text-primary">
                  {m.titre}
                </h3>
                <p className="mt-1 text-sm text-ink/75">{m.description}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-6 text-sm text-ink/60">
          Les dispositions détaillées seront précisées par les textes
          d&apos;application de la loi — [À préciser par texte
          d&apos;application].
        </p>
      </section>
    </div>
  );
}
