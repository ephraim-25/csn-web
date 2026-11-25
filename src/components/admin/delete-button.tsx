"use client";

import { useTransition } from "react";

export function DeleteButton({
  action,
  id,
  label = "Supprimer",
}: {
  action: (id: string) => Promise<void>;
  id: string;
  label?: string;
}) {
  const [pending, startTransition] = useTransition();
  return (
    <button
      type="button"
      disabled={pending}
      onClick={() => {
        if (window.confirm("Confirmer la suppression ?")) {
          startTransition(() => action(id));
        }
      }}
      className="inline-flex min-h-9 items-center rounded-[2px] px-3 text-xs font-semibold text-red transition-colors hover:bg-red/10 disabled:opacity-50"
    >
      {pending ? "…" : label}
    </button>
  );
}
