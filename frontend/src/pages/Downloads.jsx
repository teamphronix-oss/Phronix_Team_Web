import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { X, Play, ArrowUpRight, ExternalLink } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import SecureDownloadCard from "../components/SecureDownloadCard";
import ProjectCard from "../components/ProjectCard";
import Seam from "../components/Seam";
import AccountNotice from "../components/AccountNotice";
import useDialog from "../hooks/useDialog";
import siteConfig from "../data/siteConfig";
import {
  projects as portfolioProjects,
  projectCategories as portfolioCategories,
} from "../data/projects";

const API = siteConfig.apiBaseUrl;

// Project links can be a video or the live site; label the button to match.
const isVideoUrl = (url) => /(?:youtube\.com|youtu\.be|vimeo\.com)\//i.test(url || "");

export default function Downloads() {
  const location = useLocation();
  const navigate = useNavigate();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  // Portfolio projects state (moved here from Projects.jsx)
  const [category, setCategory] = useState("All");

  // The open project lives in the URL (/downloads#doctify), so other pages can
  // link straight to it and the browser's Back button closes it.
  const openId = location.hash.slice(1);
  const active = portfolioProjects.find((p) => p.id === openId) || null;
  const openProject = (project) => navigate(`#${project.id}`, { preventScrollReset: true });
  const closeProject = () => navigate(location.pathname, { replace: true });
  const dialogRef = useDialog(Boolean(active), closeProject);

  useEffect(() => {
    fetch(`${API}/downloads/client`)
      .then((res) => res.json())
      .then((data) => setProjects(data.downloads || []))
      .catch((err) => console.error("Failed to load client downloads:", err))
      .finally(() => setLoading(false));
  }, []);

  const anyRequiresLogin = projects.some((p) => p.requires_login);

  const filteredProjects = useMemo(() => {
    if (category === "All") return portfolioProjects;
    return portfolioProjects.filter((p) => p.category === category);
  }, [category]);

  return (
    <div className="page-head-section section">
      {/* ─────────────────────────────────────────── */}
      {/* Featured Projects / Case Studies */}
      {/* ─────────────────────────────────────────── */}
      <div className="container">
        <SectionHeading
          eyebrow="Portfolio & Case Studies"
          title="Work we've built for real clients"
          description="Websites, business software and learning tools. Open any project to see what it does and visit it live where available."
        />

        {/* Category Filters from projects.js */}
        <div className="filter-bar" role="tablist" aria-label="Filter projects by category">
          {portfolioCategories.map((c) => (
            <button
              key={c}
              role="tab"
              aria-selected={category === c}
              className={`filter-chip ${category === c ? "filter-chip--active" : ""}`}
              onClick={() => setCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Portfolio Projects Grid */}
        <div className="grid grid--3">
          {filteredProjects.map((p) => (
            <ProjectCard
              key={p.id}
              project={p}
              onViewDetails={openProject}
            />
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="empty-state-wrap">
            <p className="empty-state">No projects found in this category.</p>
          </div>
        )}
      </div>

      {/* ─────────────────────────────────────────── */}
      {/* Project Details Modal */}
      {/* ─────────────────────────────────────────── */}
      {active && createPortal(
        <div className="modal-overlay" onClick={closeProject} data-lenis-prevent>
          <div
            className="modal"
            ref={dialogRef}
            tabIndex={-1}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={active.name}
          >
            <button
              className="modal__close"
              onClick={closeProject}
              aria-label="Close details"
            >
              <X size={20} />
            </button>

            <img
              src={active.image}
              alt={`${active.name} preview`}
              className="modal__image"
            />

            {active.category && <span className="tag">{active.category}</span>}

            <h3>{active.name}</h3>

            <p>{active.description}</p>

            {active.features && active.features.length > 0 && (
              <div style={{ margin: "16px 0" }}>
                <h4 style={{ fontSize: "14px", marginBottom: "8px", color: "var(--ink)" }}>What it does</h4>
                <ul style={{ listStyle: "disc", paddingLeft: "20px", color: "var(--ink-soft)", fontSize: "13.5px", lineHeight: 1.6 }}>
                  {active.features.map((feat, i) => (
                    <li key={i}>{feat}</li>
                  ))}
                </ul>
              </div>
            )}

            {active.technologies?.length > 0 && (
              <div className="service-card__tags">
                {active.technologies.map((technology) => (
                  <span className="tag" key={technology}>
                    {technology}
                  </span>
                ))}
              </div>
            )}

            <div className="project-card__actions">
              {active.demoUrl && (
                <a
                  href={active.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--outline btn--sm"
                >
                  {isVideoUrl(active.demoUrl) ? (
                    <>
                      <Play size={15} />
                      Watch Video
                    </>
                  ) : (
                    <>
                      <ExternalLink size={15} />
                      Visit Website
                    </>
                  )}
                </a>
              )}

              <Link to="/contact" className="btn btn--gold btn--sm">
                Contact Us
                <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>
        </div>,
        document.body
      )}

      <Seam />

      {/* ─────────────────────────────────────────── */}
      {/* Client Project Downloads */}
      {/* ─────────────────────────────────────────── */}
      <div className="container section">
        <SectionHeading
          eyebrow="Downloads"
          title="Client project downloads"
          description="For existing clients. Send a request and we'll confirm it with you on WhatsApp, then share a secure one-time download link."
        />

        <AccountNotice requiresLogin={anyRequiresLogin} />

        <div className="grid grid--3">
          {projects.map((p) => (
            <SecureDownloadCard key={p.id} project={p} projectType="client" />
          ))}
        </div>

        {!loading && projects.length === 0 && (
          <p className="empty-state">No client downloads available yet.</p>
        )}
      </div>
    </div>
  );
}
