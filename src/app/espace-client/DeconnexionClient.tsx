"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function DeconnexionClient() {
  const router = useRouter();
  const [error, setError] = useState("");

  async function logout() {
    setError("");
    try {
      const response = await fetch("/api/clients/session", { method: "DELETE" });
      if (!response.ok) throw new Error("La déconnexion est indisponible.");
      router.replace("/compte");
      router.refresh();
    } catch (logoutError) {
      setError(logoutError instanceof Error ? logoutError.message : "La déconnexion est indisponible.");
    }
  }

  return (
    <>
      <button className="admin-logout" onClick={logout} type="button">Déconnexion</button>
      {error && <p className="admin-error" role="alert">{error}</p>}
    </>
  );
}
