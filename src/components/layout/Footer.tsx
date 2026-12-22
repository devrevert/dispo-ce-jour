export function Footer() {
  return (
    <footer>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          gap: 24,
          maxWidth: 1280,
          margin: "0 auto",
        }}
      >
        <div>
          <strong style={{ color: "#FFC800", fontSize: 22 }}>DispoceJour.fr</strong>
          <p style={{ margin: "6px 0 0", opacity: 0.85 }}>
            Disponibilité immédiate — Électricité, éclairage, lampes &amp; ampoules.
          </p>
        </div>
        <div style={{ fontSize: 15, opacity: 0.75 }}>
          © {new Date().getFullYear()} DispoceJour.fr — Tous droits réservés.
        </div>
      </div>
    </footer>
  );
}
