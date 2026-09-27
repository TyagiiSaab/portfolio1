import { Link } from "react-router-dom";
import { usePageMeta } from "../hooks/usePageMeta";
import { Reveal } from "../components/Reveal";
import "./NotFound.css";

export function NotFound() {
  usePageMeta(
    "Page not found — Vashu Tyagi",
    "This page doesn't exist. Return to the portfolio home, projects, about or contact pages.",
  );

  return (
    <div className="container page not-found">
      <Reveal>
        <p className="eyebrow">404</p>
        <h1>This page doesn&rsquo;t exist</h1>
        <p className="lead">
          The link may be broken, or the page may have moved. Here are useful places to go
          instead.
        </p>
        <div className="not-found-actions">
          <Link to="/" className="btn btn-primary">
            Back to Home
          </Link>
          <Link to="/projects" className="btn btn-ghost">
            View Projects
          </Link>
        </div>
      </Reveal>
    </div>
  );
}
