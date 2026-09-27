import { Link } from "react-router-dom";
import { gmailCompose, site, whatsappUrl } from "../data/site";
import "./Footer.css";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <p className="footer-name">{site.name}</p>
          <p className="footer-tag">
            Modern websites for businesses that want to build a stronger online presence.
          </p>
        </div>
        <nav className="footer-nav" aria-label="Footer">
          <p className="footer-heading">Navigate</p>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/projects">Projects</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </nav>
        <div className="footer-contact">
          <p className="footer-heading">Contact</p>
          <ul>
            <li>
              <a href={gmailCompose()} target="_blank" rel="noreferrer">
                {site.email}
              </a>
            </li>
            <li>
              <a href={whatsappUrl} target="_blank" rel="noreferrer">
                WhatsApp: {site.phoneDisplay}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>© {year} {site.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}
