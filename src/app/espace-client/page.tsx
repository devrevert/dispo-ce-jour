import Link from "next/link";
import { AdressesClient, type CustomerAddress } from "./AdressesClient";
import { DeconnexionClient } from "./DeconnexionClient";
import { requireCustomer } from "@/lib/auth";
import { getDbPool } from "@/lib/db";

interface CustomerOrder {
  numero: string;
  statut: string;
  total_ttc: string | number;
  devise: string;
  created_at: Date;
}

const orderStatus: Record<string, string> = {
  en_attente_paiement: "En attente de paiement",
  payee: "Payée",
  en_preparation: "En préparation",
  expediee: "Expédiée",
  livree: "Livrée",
  annulee: "Annulée",
  remboursee: "Remboursée",
};

export default async function CustomerAccountPage() {
  const user = await requireCustomer();
  const pool = getDbPool();
  const [orders, addresses] = await Promise.all([
    pool.query<CustomerOrder>(
    `SELECT numero, statut, total_ttc, devise, created_at
     FROM commandes
     WHERE utilisateur_id = $1
     ORDER BY created_at DESC
     LIMIT 50`,
      [user.id],
    ),
    pool.query<CustomerAddress>(
      `SELECT id, nom, adresse_1, adresse_2, code_postal, ville, pays, telephone,
              est_facturation, est_livraison
       FROM adresses_client
       WHERE utilisateur_id = $1
       ORDER BY est_livraison DESC, est_facturation DESC, created_at DESC`,
      [user.id],
    ),
  ]);

  return (
    <main className="admin-page">
      <header className="admin-topbar">
        <Link className="admin-brand" href="/">DispoceJour.fr</Link>
        <div className="admin-user"><span>{user.nom}</span><DeconnexionClient /></div>
      </header>
      <section className="admin-content">
        <p className="admin-eyebrow">Espace client</p>
        <h1>Bonjour {user.nom}</h1>
        <p className="admin-lead">{user.email}</p>
        <section className="admin-table-card">
          <h2>Mes commandes</h2>
          {orders.rows.length ? (
            <div className="admin-table-scroll">
              <table className="admin-table">
                <thead><tr><th>Commande</th><th>Date</th><th>État</th><th>Total</th></tr></thead>
                <tbody>
                  {orders.rows.map((order) => (
                    <tr key={order.numero}>
                      <td>{order.numero}</td>
                      <td>{new Date(order.created_at).toLocaleDateString("fr-FR")}</td>
                      <td>{orderStatus[order.statut] ?? order.statut}</td>
                      <td>{new Intl.NumberFormat("fr-FR", { style: "currency", currency: order.devise }).format(Number(order.total_ttc))}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : <p>Aucune commande enregistrée pour le moment.</p>}
        </section>
        <section className="customer-address-section">
          <AdressesClient initialAddresses={addresses.rows} />
        </section>
      </section>
    </main>
  );
}
