import Link from "next/link";
import Image from "next/image";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="sf-in">
        <Image
          className="sf-logo"
          src="/images/dispocejour-logo-sans-contour.png"
          alt=""
          aria-hidden="true"
          width={761}
          height={761}
        />
        <div className="sf-cols">
          <div>
            <h3>Catalogue</h3>
            <ul>
              <li><Link href="/catalogue/electricite" scroll={false}>Électricité</Link></li>
              <li><Link href="/catalogue/quincaillerie-serrurerie" scroll={false}>Serrurerie</Link></li>
              <li><Link href="/catalogue/visserie-consommables" scroll={false}>Visserie &amp; Consommables</Link></li>
              <li><Link href="/promotions">Promotions</Link></li>
              <li><Link href="/catalogue/destockage">Déstockage</Link></li>
            </ul>
          </div>
          <div>
            <h3>Aide</h3>
            <ul>
              <li><Link href="/contact">Nous contacter</Link></li>
              <li><Link href="/suivi-commande">Suivi de commande</Link></li>
              <li><Link href="/livraison-retrait">Livraison et retrait</Link></li>
              <li><Link href="/retours-garanties">Retours et garanties</Link></li>
            </ul>
          </div>
          <div>
            <h3>Informations</h3>
            <ul>
              <li><Link href="/conditions-generales-vente">Conditions générales de vente</Link></li>
              <li><Link href="/mentions-legales">Mentions légales</Link></li>
              <li><Link href="/confidentialite">Politique de confidentialité</Link></li>
              <li><Link href="/cookies">Gestion des cookies</Link></li>
            </ul>
          </div>
        </div>
        <p className="sf-bottom">© {new Date().getFullYear()} DispoceJour.fr · Électricité · Serrurerie · Visserie &amp; Consommables · Un site du groupe Revert</p>
      </div>
      <Image
        className="sf-watermark"
        src="/images/dispocejour-wordmark.png"
        alt=""
        aria-hidden="true"
        width={1299}
        height={1299}
      />
    </footer>
  );
}
