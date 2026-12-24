import { redirect } from "next/navigation";
import { getCurrentUser, isAdminRole } from "@/lib/auth";
import { ConnexionClient } from "./ConnexionClient";

export default async function CustomerLoginPage() {
  const user = await getCurrentUser();
  if (user?.role === "client") redirect("/espace-client");
  if (user && isAdminRole(user.role)) redirect("/admin");

  return (
    <main className="admin-auth">
      <ConnexionClient />
    </main>
  );
}
