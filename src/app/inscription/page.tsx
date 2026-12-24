"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

export default function CustomerRegistrationPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setError("");
    const form = new FormData(event.currentTarget);
    try {
      const response = await fetch("/api/clients/inscription", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nom: form.get("nom"),
          email: form.get("email"),
          password: form.get("password"),
        }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? "Le compte n’a pas pu être créé.");
      router.replace("/espace-client");
      router.refresh();
    } catch (registrationError) {
      setError(registrationError instanceof Error ? registrationError.message : "Le compte n’a pas pu être créé.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="admin-auth">
      <form className="admin-auth-card" onSubmit={submit}>
        <Link className="admin-brand" href="/">DispoceJour.fr</Link>
        <p className="admin-eyebrow">Espace client</p>
        <h1>Créer un compte</h1>
        <label>Nom complet<input autoComplete="name" maxLength={180} name="nom" required /></label>
        <label>Adresse e-mail<input autoComplete="email" maxLength={320} name="email" required type="email" /></label>
        <label>Mot de passe<input autoComplete="new-password" minLength={12} name="password" required type="password" /></label>
        <p className="account-auth-help">12 caractères minimum.</p>
        {error && <p className="admin-error" role="alert">{error}</p>}
        <button disabled={submitting} type="submit">{submitting ? "Création…" : "Créer mon compte"}</button>
        <p className="account-auth-help">Déjà client ? <Link href="/compte">Se connecter</Link></p>
      </form>
    </main>
  );
}
