"use client";

import { useState } from "react";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    const data = new FormData(form);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        body: JSON.stringify({
          nom: data.get("nom"),
          email: data.get("email"),
          sujet: data.get("sujet"),
          message: data.get("message"),
          honeypot: data.get("website"),
        }),
      });
      setStatus(res.ok ? "sent" : "error");
      if (res.ok) form.reset();
    } catch {
      setStatus("error");
    }
  }

  const inputCls =
    "mt-1 w-full rounded-[2px] border border-ink/20 bg-white px-3 py-2.5 text-sm text-ink placeholder:text-ink/40 focus:border-accent";
  const labelCls = "block text-sm font-medium text-ink";

  if (status === "sent") {
    return (
      <div className="rounded-[2px] border border-ink/10 bg-white p-6">
        <p className="font-display text-lg font-semibold text-primary">
          Message envoyé
        </p>
        <p className="mt-2 text-sm text-ink/75">
          Merci de nous avoir contactés. Le secrétariat vous répondra dans les
          meilleurs délais.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-[2px] border border-ink/10 bg-white p-6"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="nom" className={labelCls}>
            Nom complet <span aria-hidden="true">*</span>
          </label>
          <input
            id="nom"
            name="nom"
            type="text"
            required
            autoComplete="name"
            className={inputCls}
          />
        </div>
        <div>
          <label htmlFor="email" className={labelCls}>
            Adresse email <span aria-hidden="true">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className={inputCls}
          />
        </div>
      </div>
      <div className="mt-4">
        <label htmlFor="sujet" className={labelCls}>
          Sujet
        </label>
        <input id="sujet" name="sujet" type="text" className={inputCls} />
      </div>
      <div className="mt-4">
        <label htmlFor="message" className={labelCls}>
          Message <span aria-hidden="true">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className={inputCls}
        />
      </div>

      {/* Honeypot anti-spam — invisible pour les humains */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Ne pas remplir</label>
        <input id="website" name="website" type="text" tabIndex={-1} />
      </div>

      {status === "error" && (
        <p role="alert" className="mt-3 text-sm text-red">
          Une erreur est survenue. Veuillez réessayer ou nous écrire par email.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-6 inline-flex min-h-11 items-center rounded-[2px] bg-primary px-6 text-sm font-semibold text-white transition-colors duration-200 ease-(--ease-out-quart) hover:bg-accent disabled:opacity-60"
      >
        {status === "sending" ? "Envoi…" : "Envoyer le message"}
      </button>
    </form>
  );
}
