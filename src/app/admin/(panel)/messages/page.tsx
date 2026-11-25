import { prisma } from "@/lib/prisma";
import { deleteMessage, markMessageLu } from "@/lib/admin-actions";
import { DeleteButton } from "@/components/admin/delete-button";

export const metadata = { title: "Messages — Admin" };

export default async function MessagesAdminPage() {
  const messages = await prisma.contactMessage.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <h1 className="font-display text-2xl font-semibold text-primary">
        Messages de contact
      </h1>
      <ul className="mt-6 space-y-3">
        {messages.map((m) => (
          <li
            key={m.id}
            className={`rounded-[2px] border bg-white p-4 ${
              m.lu ? "border-ink/10" : "border-accent/40"
            }`}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <p className="text-sm font-semibold text-ink">
                  {m.nom}
                  {!m.lu && (
                    <span className="ml-2 rounded-[2px] bg-yellow px-1.5 py-0.5 text-[0.65rem] font-bold text-primary">
                      NON LU
                    </span>
                  )}
                </p>
                <p className="text-xs text-ink/50">
                  {m.email}
                  {m.sujet ? ` — ${m.sujet}` : ""} —{" "}
                  {m.createdAt.toLocaleString("fr-FR")}
                </p>
                <p className="mt-2 whitespace-pre-wrap text-sm text-ink/80">
                  {m.message}
                </p>
              </div>
              <div className="flex shrink-0 flex-col items-end gap-1">
                <form action={markMessageLu.bind(null, m.id, !m.lu)}>
                  <button
                    type="submit"
                    className="inline-flex min-h-9 items-center rounded-[2px] px-3 text-xs font-semibold text-accent hover:bg-accent/10"
                  >
                    {m.lu ? "Marquer non lu" : "Marquer lu"}
                  </button>
                </form>
                <DeleteButton action={deleteMessage} id={m.id} />
              </div>
            </div>
          </li>
        ))}
        {messages.length === 0 && (
          <li className="rounded-[2px] border border-dashed border-ink/20 p-6 text-center text-sm text-ink/50">
            Aucun message reçu.
          </li>
        )}
      </ul>
    </div>
  );
}
