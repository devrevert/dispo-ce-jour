"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function AdminSignInPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSubmitting(true);
    const form = new FormData(event.currentTarget);
    try {
      const response = await fetch("/api/admin/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: form.get("email"),
          password: form.get("password"),
        }),
      });
      const result: { error?: string } = await response.json();
      if (!response.ok) {
        setError(result.error ?? "La connexion a échoué.");
        return;
      }
      router.replace("/admin");
      router.refresh();
    } catch {
      setError("Le serveur ne répond pas. Réessayez dans un instant.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="admin-auth">
      <form className="admin-auth-card" onSubmit={handleSubmit}>
        <Link className="admin-brand" href="/">DispoceJour.fr</Link>
        <p className="admin-eyebrow">Espace équipe</p>
        <h1>Connexion au back-office</h1>
        <label>
          Adresse e-mail
          <input autoComplete="username" name="email" required type="email" />
        </label>
        <label>
          Mot de passe
          <input autoComplete="current-password" name="password" required type="password" />
        </label>
        {error && <p className="admin-error" role="alert">{error}</p>}
        <button disabled={submitting} type="submit">
          {submitting ? "Connexion…" : "Se connecter"}
        </button>
      </form>
    </main>
  );
}
