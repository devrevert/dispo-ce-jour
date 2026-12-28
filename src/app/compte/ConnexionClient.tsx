"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

export function ConnexionClient() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setError("");
    const form = new FormData(event.currentTarget);
    try {
      const response = await fetch("/api/clients/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: form.get("email"), password: form.get("password") }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? "Connexion impossible.");
      router.replace("/espace-client");
      router.refresh();
    } catch (loginError) {
      setError(loginError instanceof Error ? loginError.message : "Connexion impossible.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="admin-auth-card" onSubmit={submit}>
      <Link className="admin-brand" href="/">DispoceJour.fr</Link>
      <p className="admin-eyebrow">Espace client</p>
      <h1>Connectez-vous</h1>
      <label>Adresse e-mail<input autoComplete="username" name="email" required type="email" /></label>
      <label>Mot de passe<input autoComplete="current-password" name="password" required type="password" /></label>
      {error && <p className="admin-error" role="alert">{error}</p>}
      <button disabled={submitting} type="submit">{submitting ? "Connexion…" : "Se connecter"}</button>
      <p className="account-auth-help">Pas encore de compte ? <Link href="/inscription">Créer un compte</Link></p>
    </form>
  );
}
