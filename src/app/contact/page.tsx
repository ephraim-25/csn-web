import type { Metadata } from "next";
import { A_FOURNIR, CONTACT, CSN } from "@/lib/content";
import { ContactForm } from "./contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description: `Coordonnées et formulaire de contact du ${CSN.nom}.`,
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      <h1 className="font-display text-4xl font-semibold text-primary">Contact</h1>
      <div className="mt-10 grid gap-10 lg:grid-cols-2">
        <div>
          <h2 className="font-display text-xl font-semibold text-primary">
            Coordonnées
          </h2>
          <address className="mt-4 space-y-4 text-ink/80 not-italic">
            <div>
              <p className="text-sm font-semibold text-ink">
                Siège du Secrétariat permanent
              </p>
              <p className="mt-1 text-sm">{CONTACT.adresse}</p>
            </div>
            <div>
              <p className="text-sm font-semibold text-ink">Téléphone</p>
              <p className="mt-1">
                <a
                  href={`tel:${CONTACT.telephone.replace(/\s/g, "")}`}
                  className="text-accent hover:text-primary"
                >
                  {CONTACT.telephone}
                </a>
              </p>
            </div>
            <div>
              <p className="text-sm font-semibold text-ink">Email</p>
              <p className="mt-1">
                {CONTACT.email ? (
                  <a
                    href={`mailto:${CONTACT.email}`}
                    className="text-accent hover:text-primary"
                  >
                    {CONTACT.email}
                  </a>
                ) : (
                  <span className="text-ink/50">{A_FOURNIR}</span>
                )}
              </p>
            </div>
            <div>
              <p className="text-sm font-semibold text-ink">
                Horaires d&apos;ouverture
              </p>
              <p className="mt-1">
                {CONTACT.horaires ?? (
                  <span className="text-ink/50">{A_FOURNIR}</span>
                )}
              </p>
            </div>
          </address>
        </div>
        <ContactForm />
      </div>
    </div>
  );
}
