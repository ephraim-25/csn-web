import { prisma } from "@/lib/prisma";
import { deleteArticle, saveArticle } from "@/lib/admin-actions";
import { DeleteButton } from "@/components/admin/delete-button";

export const metadata = { title: "Actualités — Admin" };

const inputCls =
  "mt-1 w-full rounded-[2px] border border-ink/20 bg-white px-3 py-2 text-sm focus:border-accent";
const labelCls = "block text-sm font-medium text-ink";

export default async function ArticlesAdminPage({
  searchParams,
}: {
  searchParams: Promise<{ edit?: string }>;
}) {
  const { edit } = await searchParams;
  const [articles, editing] = await Promise.all([
    prisma.article.findMany({ orderBy: { publieLe: "desc" } }),
    edit ? prisma.article.findUnique({ where: { id: edit } }) : null,
  ]);

  return (
    <div>
      <h1 className="font-display text-2xl font-semibold text-primary">
        Actualités &amp; communiqués
      </h1>

      <form
        action={saveArticle}
        className="mt-6 rounded-[2px] border border-ink/10 bg-white p-6"
      >
        {editing && <input type="hidden" name="id" value={editing.id} />}
        <h2 className="font-display text-lg font-semibold text-ink">
          {editing ? "Modifier l'article" : "Nouvel article"}
        </h2>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label htmlFor="titre" className={labelCls}>
              Titre *
            </label>
            <input
              id="titre"
              name="titre"
              required
              defaultValue={editing?.titre}
              className={inputCls}
            />
          </div>
          <div>
            <label htmlFor="slug" className={labelCls}>
              Slug (URL)
            </label>
            <input
              id="slug"
              name="slug"
              defaultValue={editing?.slug}
              className={inputCls}
            />
          </div>
          <div>
            <label htmlFor="type" className={labelCls}>
              Type
            </label>
            <select
              id="type"
              name="type"
              defaultValue={editing?.type ?? "article"}
              className={inputCls}
            >
              <option value="article">Article</option>
              <option value="communique">Communiqué officiel</option>
            </select>
          </div>
          <div>
            <label htmlFor="publieLe" className={labelCls}>
              Date de publication
            </label>
            <input
              id="publieLe"
              name="publieLe"
              type="date"
              defaultValue={
                editing
                  ? editing.publieLe.toISOString().slice(0, 10)
                  : new Date().toISOString().slice(0, 10)
              }
              className={inputCls}
            />
          </div>
          <div>
            <label htmlFor="statut" className={labelCls}>
              Statut
            </label>
            <select
              id="statut"
              name="statut"
              defaultValue={editing?.statut ?? "brouillon"}
              className={inputCls}
            >
              <option value="brouillon">Brouillon</option>
              <option value="publie">Publié</option>
            </select>
          </div>
          <div>
            <label htmlFor="urlExterne" className={labelCls}>
              Lien externe (actualité en ligne)
            </label>
            <input
              id="urlExterne"
              name="urlExterne"
              type="url"
              defaultValue={editing?.urlExterne ?? ""}
              placeholder="https://…"
              className={inputCls}
            />
          </div>
          <div>
            <label htmlFor="source" className={labelCls}>
              Source / média
            </label>
            <input
              id="source"
              name="source"
              defaultValue={editing?.source ?? ""}
              placeholder="ex. Le Potentiel"
              className={inputCls}
            />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="resume" className={labelCls}>
              Résumé
            </label>
            <textarea
              id="resume"
              name="resume"
              rows={2}
              defaultValue={editing?.resume ?? ""}
              className={inputCls}
            />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="contenu" className={labelCls}>
              Contenu (Markdown) *
            </label>
            <textarea
              id="contenu"
              name="contenu"
              required
              rows={10}
              defaultValue={editing?.contenu}
              className={`${inputCls} font-mono`}
            />
          </div>
          <div>
            <label htmlFor="image" className={labelCls}>
              Image de couverture
            </label>
            <input
              id="image"
              name="image"
              type="file"
              accept=".jpg,.jpeg,.png,.webp"
              className="mt-1 w-full text-sm text-ink/70 file:mr-3 file:rounded-[2px] file:border-0 file:bg-primary file:px-3 file:py-2 file:text-xs file:font-semibold file:text-white"
            />
            {editing?.imageUrl && (
              <input
                type="hidden"
                name="imageExistante"
                value={editing.imageUrl}
              />
            )}
          </div>
        </div>

        <button
          type="submit"
          className="mt-6 inline-flex min-h-11 items-center rounded-[2px] bg-primary px-6 text-sm font-semibold text-white transition-colors hover:bg-accent"
        >
          {editing ? "Enregistrer" : "Publier l'article"}
        </button>
        {editing && (
          <a
            href="/admin/articles"
            className="ml-4 inline-flex min-h-11 items-center text-sm font-semibold text-ink/60 hover:text-primary"
          >
            Annuler
          </a>
        )}
      </form>

      <ul className="mt-8 space-y-2">
        {articles.map((a) => (
          <li
            key={a.id}
            className="flex items-center justify-between rounded-[2px] border border-ink/10 bg-white px-4 py-3"
          >
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-ink">{a.titre}</p>
              <p className="text-xs text-ink/50">
                {a.publieLe.toISOString().slice(0, 10)} — {a.type} — {a.statut}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-1">
              <a
                href={`/admin/articles?edit=${a.id}`}
                className="inline-flex min-h-9 items-center rounded-[2px] px-3 text-xs font-semibold text-accent hover:bg-accent/10"
              >
                Modifier
              </a>
              <DeleteButton action={deleteArticle} id={a.id} />
            </div>
          </li>
        ))}
        {articles.length === 0 && (
          <li className="rounded-[2px] border border-dashed border-ink/20 p-6 text-center text-sm text-ink/50">
            Aucun article pour le moment.
          </li>
        )}
      </ul>
    </div>
  );
}
