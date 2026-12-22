export function Footer() {
  return (
    <footer className="site-footer">
      <div className="sf-in">
        <div className="sf-cols">
          <div>
            <h3>Catalogue</h3>
            <ul>
              <li><a href="#hero">Électricité</a></li>
              <li><a href="#hero">Quincaillerie - Serrurerie</a></li>
              <li><a href="#catalogue">Promotions</a></li>
              <li><a href="#catalogue">Déstockage</a></li>
            </ul>
          </div>
          <div>
            <h3>Aide</h3>
            <ul>
              <li><a href="#services">Nous contacter</a></li>
              <li><a href="#services">Suivi de commande</a></li>
              <li><a href="#services">Livraison et retrait</a></li>
              <li><a href="#services">Retours et garanties</a></li>
            </ul>
          </div>
          <div>
            <h3>Informations</h3>
            <ul>
              <li><a href="#apropos">Conditions générales de vente</a></li>
              <li><a href="#apropos">Mentions légales</a></li>
              <li><a href="#apropos">Politique de confidentialité</a></li>
              <li><a href="#apropos">Gestion des cookies</a></li>
            </ul>
          </div>
        </div>
        <p className="sf-bottom">
          © {new Date().getFullYear()} DispoceJour.fr · Quincaillerie · Serrurerie · Électricité · Un site du groupe Revert
        </p>
      </div>
    </footer>
  );
}
