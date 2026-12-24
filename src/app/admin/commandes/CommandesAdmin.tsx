"use client";

import { useCallback, useEffect, useState } from "react";

interface OrderLine {
  reference: string;
  designation: string;
  quantite: number;
  total_ligne_ttc: string | number;
}

interface Order {
  id: string;
  numero: string;
  email_client: string;
  statut: string;
  total_ttc: string | number;
  devise: string;
  adresse_livraison: Record<string, unknown>;
  created_at: string;
  nombre_articles: number;
  lignes: OrderLine[];
}

const STATUS_LABELS: Record<string, string> = {
  en_attente_paiement: "En attente de paiement",
  payee: "Payée",
  en_preparation: "En préparation",
  expediee: "Expédiée",
  livree: "Livrée",
  annulee: "Annulée",
  remboursee: "Remboursée",
};

const NEXT_STATUS: Record<string, string> = {
  payee: "en_preparation",
  en_preparation: "expediee",
  expediee: "livree",
};

export function CommandesAdmin() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const loadOrders = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/admin/commandes");
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? "Impossible de charger les commandes.");
      setOrders(result.commandes);
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : "Impossible de charger les commandes.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadOrders();
  }, [loadOrders]);

  async function advanceOrder(order: Order) {
    const nextStatus = NEXT_STATUS[order.statut];
    if (!nextStatus) return;
    setUpdating(order.id);
    setError("");
    setNotice("");
    try {
      const response = await fetch(`/api/admin/commandes/${order.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ statut: nextStatus }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? "La commande n’a pas pu être mise à jour.");
      setNotice(`Commande ${order.numero} : ${STATUS_LABELS[nextStatus]}.`);
      await loadOrders();
    } catch (updateError) {
      setError(updateError instanceof Error ? updateError.message : "La commande n’a pas pu être mise à jour.");
    } finally {
      setUpdating(null);
    }
  }

  return (
    <section className="admin-table-card">
      {notice && <p className="admin-notice" role="status">{notice}</p>}
      {error && <p className="admin-error" role="alert">{error}</p>}
      {loading ? <p>Chargement des commandes…</p> : orders.length === 0 ? (
        <p>Aucune commande enregistrée. Les commandes payées apparaîtront ici une fois le paiement en ligne activé.</p>
      ) : (
        <div className="admin-table-scroll">
          <table className="admin-table">
            <thead><tr><th>Commande</th><th>Date</th><th>Client</th><th>Articles</th><th>État</th><th>Total</th><th>Suivi</th></tr></thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id}>
                  <td>{order.numero}</td>
                  <td>{new Date(order.created_at).toLocaleDateString("fr-FR")}</td>
                  <td>{order.email_client}</td>
                  <td>
                    <details>
                      <summary>{order.nombre_articles} article(s)</summary>
                      <ul>{order.lignes.map((line, index) => <li key={`${line.reference}-${index}`}>{line.quantite} × {line.designation} ({line.reference})</li>)}</ul>
                      <strong>Livraison</strong>
                      <pre>{JSON.stringify(order.adresse_livraison, null, 2)}</pre>
                    </details>
                  </td>
                  <td>{STATUS_LABELS[order.statut] ?? order.statut}</td>
                  <td>{new Intl.NumberFormat("fr-FR", { style: "currency", currency: order.devise }).format(Number(order.total_ttc))}</td>
                  <td>
                    {NEXT_STATUS[order.statut] ? (
                      <button className="admin-secondary" disabled={updating === order.id} onClick={() => void advanceOrder(order)} type="button">
                        {updating === order.id ? "Mise à jour…" : STATUS_LABELS[NEXT_STATUS[order.statut]]}
                      </button>
                    ) : "—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
