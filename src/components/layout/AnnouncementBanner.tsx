import Link from "next/link";
import { ANNOUNCEMENTS } from "@/lib/announcements";

export function AnnouncementBanner() {
  return (
    <section className="ann-banner" aria-label="Annonces">
      <div className="ann-inner">
        <p className="ann-kicker">Annonces</p>
        <ul className="ann-list">
          {ANNOUNCEMENTS.map((announcement) => (
            <li className="ann-item" key={announcement.id}>
              <span className="ann-label">{announcement.label}</span>
              <p className="ann-text">{announcement.text}</p>
              <Link className="ann-link" href={announcement.href}>
                {announcement.linkLabel}
                <span aria-hidden="true"> →</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
