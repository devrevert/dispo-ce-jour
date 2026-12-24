"use client";

import { useRouter } from "next/navigation";

export function Deconnexion() {
  const router = useRouter();

  async function logout() {
    await fetch("/api/admin/session", { method: "DELETE" });
    router.replace("/admin/connexion");
    router.refresh();
  }

  return <button className="admin-logout" onClick={logout} type="button">Déconnexion</button>;
}
