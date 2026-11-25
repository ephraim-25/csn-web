import { changePassword } from "@/lib/admin-actions";

export const metadata = { title: "Mon compte — Admin" };

const inputCls =
  "mt-1 w-full rounded-[2px] border border-ink/20 bg-white px-3 py-2 text-sm focus:border-accent";
const labelCls = "block text-sm font-medium text-ink";

export default function ComptePage() {
  return (
    <div className="max-w-md">
      <h1 className="font-display text-2xl font-semibold text-primary">
        Mon compte
      </h1>
      <form
        action={changePassword}
        className="mt-6 rounded-[2px] border border-ink/10 bg-white p-6"
      >
        <div>
          <label htmlFor="current" className={labelCls}>
            Mot de passe actuel
          </label>
          <input
            id="current"
            name="current"
            type="password"
            required
            autoComplete="current-password"
            className={inputCls}
          />
        </div>
        <div className="mt-4">
          <label htmlFor="next" className={labelCls}>
            Nouveau mot de passe (10 caractères min.)
          </label>
          <input
            id="next"
            name="next"
            type="password"
            required
            minLength={10}
            autoComplete="new-password"
            className={inputCls}
          />
        </div>
        <button
          type="submit"
          className="mt-6 inline-flex min-h-11 items-center rounded-[2px] bg-primary px-6 text-sm font-semibold text-white transition-colors hover:bg-accent"
        >
          Changer le mot de passe
        </button>
      </form>
    </div>
  );
}
