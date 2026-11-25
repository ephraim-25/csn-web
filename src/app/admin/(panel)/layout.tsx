import { Suspense } from "react";
import { redirect } from "next/navigation";
import Link from "next/link";
import { getSessionUserId } from "@/lib/auth";
import { logoutAction } from "@/lib/admin-actions";
import { AdminNav } from "./admin-nav";

export const instant = false;

export default function PanelLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-bg">
          <p className="text-sm text-ink/50">Chargement…</p>
        </div>
      }
    >
      <Panel>{children}</Panel>
    </Suspense>
  );
}

async function Panel({ children }: { children: React.ReactNode }) {
  const uid = await getSessionUserId();
  if (!uid) redirect("/admin/login");

  return (
    <div className="flex min-h-screen flex-col bg-bg">
      <header className="border-b border-ink/10 bg-primary text-white">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6">
          <Link href="/admin" className="font-display font-semibold">
            CSN — Administration
          </Link>
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="text-sm text-white/80 transition-colors hover:text-yellow"
            >
              Voir le site
            </Link>
            <form action={logoutAction}>
              <button
                type="submit"
                className="text-sm text-white/80 transition-colors hover:text-yellow"
              >
                Déconnexion
              </button>
            </form>
          </div>
        </div>
      </header>
      <div className="mx-auto flex w-full max-w-7xl flex-1 gap-6 px-4 py-8 sm:px-6">
        <AdminNav />
        <main className="min-w-0 flex-1">{children}</main>
      </div>
    </div>
  );
}
