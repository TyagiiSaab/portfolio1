import { useState, type FormEvent } from "react";
import { useSearchParams } from "react-router-dom";
import { getProject } from "../data/projects";
import { gmailCompose, site, websiteTypes, whatsappMessage, whatsappUrl } from "../data/site";
import { usePageMeta } from "../hooks/usePageMeta";
import { Reveal } from "../components/Reveal";
import "./Contact.css";

const budgets = [
  "Not sure yet",
  "Under ₹10,000",
  "₹10,000 – ₹25,000",
  "₹25,000 – ₹50,000",
  "₹50,000+",
];

export function Contact() {
  usePageMeta(
    "Contact — Vashu Tyagi",
    "Have a website project in mind? Contact Vashu Tyagi by email or WhatsApp to discuss your business website.",
  );

  const [params] = useSearchParams();
  const related = params.get("project");
  const relatedProject = related ? getProject(related) : undefined;

  const [copied, setCopied] = useState(false);
  const [formError, setFormError] = useState("");

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
      setFormError("Copy didn’t work in this browser — please copy the address manually.");
    }
  }

  /** No backend: open WhatsApp with the enquiry pre-filled. */
  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const business = String(data.get("business") ?? "").trim();
    const type = String(data.get("type") ?? "");
    const budget = String(data.get("budget") ?? "");
    const details = String(data.get("details") ?? "").trim();

    if (!name || !email || !details) {
      setFormError("Please fill in your name, email and a few project details.");
      return;
    }
    setFormError("");

    const lines = [
      whatsappMessage,
      "",
      `Name: ${name}`,
      `Email: ${email}`,
      business ? `Business: ${business}` : null,
      type ? `Type of website: ${type}` : null,
      budget ? `Estimated budget: ${budget}` : null,
      relatedProject ? `Interested in: ${relatedProject.name}` : null,
      "",
      "Project details:",
      details,
    ].filter((l) => l !== null);

    window.open(
      `https://wa.me/917400000828?text=${encodeURIComponent(lines.join("\n"))}`,
      "_blank",
      "noopener",
    );
  }

  return (
    <div className="container page">
      <Reveal>
        <header className="page-head">
          <p className="eyebrow">Contact</p>
          <h1>Let&rsquo;s Talk About Your Website</h1>
          <p className="lead">
            Have an idea for a new website or want to improve an existing one? Tell me a
            little about your project and let&rsquo;s explore what we can build.
          </p>
          {relatedProject && (
            <p className="related-note">
              You&rsquo;re enquiring about the <strong>{relatedProject.name}</strong> — the
              form below will mention it in your email.
            </p>
          )}
        </header>
      </Reveal>

      <div className="contact-grid">
        <Reveal>
          <section className="card contact-card" aria-labelledby="direct">
            <h2 id="direct">Reach me directly</h2>
            <dl className="contact-lines">
              <div>
                <dt>Email</dt>
                <dd>
                  <a href={gmailCompose()} target="_blank" rel="noreferrer">
                    {site.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt>WhatsApp</dt>
                <dd>{site.phoneDisplay}</dd>
              </div>
            </dl>
            <div className="contact-actions">
              <a
                href={gmailCompose()}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary"
              >
                Send an Email
              </a>
              <a href={whatsappUrl} target="_blank" rel="noreferrer" className="btn btn-ghost">
                Chat on WhatsApp
              </a>
              <button type="button" className="btn btn-ghost" onClick={copyEmail}>
                {copied ? "Copied ✓" : "Copy Email"}
              </button>
            </div>
            <p className="form-note" role="status">
              {formError ? (
                <span className="form-error">{formError}</span>
              ) : (
                "Email and WhatsApp are the fastest ways to reach me."
              )}
            </p>
          </section>
        </Reveal>

        <Reveal delay={120}>
          <section className="card contact-card" aria-labelledby="form-title">
            <h2 id="form-title">Describe your project</h2>
            <p className="form-honest">
              This form doesn&rsquo;t send anything by itself — on submit it opens
              WhatsApp with your enquiry pre-filled. Nothing is stored anywhere.
            </p>
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="field-row">
                <div className="field">
                  <label htmlFor="cf-name">Name *</label>
                  <input id="cf-name" name="name" type="text" autoComplete="name" required />
                </div>
                <div className="field">
                  <label htmlFor="cf-email">Email *</label>
                  <input
                    id="cf-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                  />
                </div>
              </div>
              <div className="field">
                <label htmlFor="cf-business">Business name</label>
                <input
                  id="cf-business"
                  name="business"
                  type="text"
                  autoComplete="organization"
                />
              </div>
              <div className="field-row">
                <div className="field">
                  <label htmlFor="cf-type">Type of website</label>
                  <select id="cf-type" name="type" defaultValue="">
                    <option value="" disabled>
                      Select a type
                    </option>
                    {websiteTypes.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="cf-budget">Estimated budget</label>
                  <select id="cf-budget" name="budget" defaultValue="">
                    <option value="" disabled>
                      Select a range
                    </option>
                    {budgets.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="field">
                <label htmlFor="cf-details">Project details *</label>
                <textarea
                  id="cf-details"
                  name="details"
                  rows={5}
                  required
                  placeholder="What does your business do, and what should the website help with?"
                />
              </div>
              {formError && (
                <p className="form-error" role="alert">
                  {formError}
                </p>
              )}
              <button type="submit" className="btn btn-primary">
                Send via WhatsApp
              </button>
            </form>
          </section>
        </Reveal>
      </div>
    </div>
  );
}
