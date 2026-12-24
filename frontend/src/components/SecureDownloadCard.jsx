import { useState } from "react";
import { Download, Lock, Loader2, Mail, CheckCircle2, MessageCircle } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { sizedImage } from "../utils/images";
import siteConfig from "../data/siteConfig";

const API = siteConfig.apiBaseUrl;

// Requests a one-time activation link for a project. Either the backend emails
// the link to the requester, or (redirectWhatsapp: true) it goes to the team
// for approval and the visitor is invited to continue on WhatsApp.
export default function SecureDownloadCard({ project, projectType }) {
  const { user, loginWithGoogle } = useAuth();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // idle | loading | sent | whatsapp | error
  const [error, setError] = useState("");
  const [resultMessage, setResultMessage] = useState("");

  const needsLogin = project.requires_login && !user;

  const whatsappUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    `Hi Phronix, I'd like to request access to download "${project.name}".`
  )}`;

  async function handleRequest(e) {
    e.preventDefault();

    if (needsLogin) {
      loginWithGoogle();
      return;
    }

    if (!project.requires_login && !email.trim()) {
      setStatus("error");
      setError("Please enter your email address.");
      return;
    }

    setStatus("loading");
    setError("");

    try {
      const res = await fetch(`${API}/downloads/${projectType}/${project.slug}/request`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(project.requires_login ? {} : { email: email.trim() }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(data.message || "Unable to request this download.");
      }

      setResultMessage(data.message || "Request received.");

      if (data.redirectWhatsapp) {
        setStatus("whatsapp");

      } else {
        setStatus("sent");
      }
    } catch (err) {
      setStatus("error");
      setError(err.message);
    }
  }

  return (
    <form className="card download-card" onSubmit={handleRequest}>
      {project.image_url && (
        <a
          href={project.youtube_url || undefined}
          target={project.youtube_url ? "_blank" : undefined}
          rel="noopener noreferrer"
          className="download-card__thumb"
        >
          <img src={sizedImage(project.image_url, 700)} alt={project.name} loading="lazy" />
        </a>
      )}

      <div className="download-card__head">
        <h3>{project.name}</h3>
        {project.version && <span className="tag">{project.version}</span>}
      </div>

      {project.description && project.description !== project.name && (
        <p>{project.description}</p>
      )}

      {status === "sent" && (
        <p className="field-success">
          <CheckCircle2 size={16} />
          {resultMessage}
        </p>
      )}

      {status === "whatsapp" && (
        <>
          <p className="field-success">
            <CheckCircle2 size={16} />
            Request received. Message us on WhatsApp so the team can confirm it with you.
          </p>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--gold btn--block"
          >
            <MessageCircle size={16} /> Continue on WhatsApp
          </a>
        </>
      )}

      {status !== "sent" && status !== "whatsapp" && (
        <>
          {!project.requires_login && (
            <div className="field">
              <label htmlFor={`email-${project.id}`}>Your email</label>
              <input
                id={`email-${project.id}`}
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          )}

          {error && <p className="field-error">{error}</p>}

          <button type="submit" className="btn btn--gold btn--block" disabled={status === "loading"}>
            {status === "loading" ? (
              <>
                <Loader2 size={16} className="spin" /> Sending request…
              </>
            ) : needsLogin ? (
              <>
                <Lock size={16} /> Sign in to request
              </>
            ) : (
              <>
                <Mail size={16} /> Request download
              </>
            )}
          </button>
        </>
      )}
    </form>
  );
}
