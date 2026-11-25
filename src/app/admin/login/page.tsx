import { LoginForm } from "./login-form";

export const metadata = { title: "Administration" };

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-bg px-4">
      <div className="w-full max-w-sm rounded-[2px] border border-ink/10 bg-white p-8">
        <h1 className="font-display text-2xl font-semibold text-primary">
          Administration CSN
        </h1>
        <p className="mt-1 text-sm text-ink/60">
          Connexion au panneau de gestion du contenu.
        </p>
        <LoginForm />
      </div>
    </div>
  );
}
