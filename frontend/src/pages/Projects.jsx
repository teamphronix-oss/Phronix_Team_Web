import { useEffect, useState } from "react";
import { Instagram, ArrowUpRight } from "lucide-react";

import SectionHeading from "../components/SectionHeading";
import SecureDownloadCard from "../components/SecureDownloadCard";
import YouTubeCard from "../components/YouTubeCard";
import AccountNotice from "../components/AccountNotice";
import siteConfig from "../data/siteConfig";
import staticYoutubeVideos from "../data/youtube";

const API = siteConfig.apiBaseUrl;

// Matches youtu.be/ID, watch?v=ID, /shorts/ID and /embed/ID.
const videoId = (url = "") =>
  url.match(/(?:youtu\.be\/|[?&]v=|\/shorts\/|\/embed\/)([\w-]{11})/)?.[1] || url;

// Admin videos come first, without showing the same video twice, then channel
// videos fill the row.
function pickVideos(adminVideos) {
  const unique = new Map();
  [...adminVideos, ...staticYoutubeVideos].forEach((v) => {
    const id = videoId(v.url);
    if (!unique.has(id)) unique.set(id, v);
  });
  return [...unique.values()].slice(0, Math.max(3, adminVideos.length));
}

export default function Projects() {
  // Student download projects state
  const [studentDownloads, setStudentDownloads] = useState([]);
  const [studentLoading, setStudentLoading] = useState(true);
  const [studentFailed, setStudentFailed] = useState(false);

  // YouTube videos state
  const [youtubeVideos, setYoutubeVideos] = useState(staticYoutubeVideos);

  useEffect(() => {
    let mounted = true;

    fetch(`${API}/downloads/student`)
      .then((res) => {
        if (!res.ok) throw new Error(`Server replied ${res.status}`);
        return res.json();
      })
      .then((data) => {
        if (mounted) setStudentDownloads(data.downloads || []);
      })
      .catch((err) => {
        console.error("Failed to load student downloads:", err);
        if (mounted) setStudentFailed(true);
      })
      .finally(() => {
        if (mounted) setStudentLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    let mounted = true;

    fetch(`${API}/youtube-videos`)
      .then((res) => res.json())
      .then((data) => {
        if (mounted && data.videos && data.videos.length > 0) {
          setYoutubeVideos(pickVideos(data.videos));
        }
      })
      .catch((err) => console.error("YouTube videos API error:", err));

    return () => {
      mounted = false;
    };
  }, []);

  const anyRequiresLogin = studentDownloads.some((p) => p.requires_login);

  return (
    <div className="page-head-section section">
      {/* ─────────────────────────────────────────── */}
      {/* Student Project Downloads */}
      {/* ─────────────────────────────────────────── */}
      <div className="container section">
        <SectionHeading
          as="h1"
          label="Student resources"
          title="Student project downloads"
          description="Send a request and we’ll take you to WhatsApp to confirm the details and any payment. Once approved, our team sends you a one-time download link."
        />

        <AccountNotice requiresLogin={anyRequiresLogin} />

        {studentLoading && (
          <div className="grid grid--3">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="card project-card project-card--skeleton">
                <div className="project-card__image skeleton-pulse" />
                <div className="skeleton-line skeleton-line--title skeleton-pulse" />
                <div className="skeleton-line skeleton-line--text skeleton-pulse" />
              </div>
            ))}
          </div>
        )}

        {!studentLoading && studentDownloads.length > 0 && (
          <div className="grid grid--3">
            {studentDownloads.map((p) => (
              <SecureDownloadCard key={p.id} project={p} projectType="student" />
            ))}
          </div>
        )}

        {!studentLoading && studentDownloads.length === 0 && (
          <div className="empty-state-wrap">
            <p className="empty-state">
              {studentFailed
                ? "We couldn’t load the downloads. Please refresh the page."
                : "No student project downloads available right now."}
            </p>
          </div>
        )}
      </div>

      {/* ─────────────────────────────────────────── */}
      {/* YouTube */}
      {/* ─────────────────────────────────────────── */}
      <div className="container section">
        <SectionHeading
          label="Videos"
          title="From the Phronix channel"
          description="Product demos and practical advice for growing a business online."
        />

        <div className="grid grid--3">
          {youtubeVideos.map((video) => (
            <YouTubeCard key={video.id} video={video} />
          ))}
        </div>
      </div>

      {/* ─────────────────────────────────────────── */}
      {/* Instagram */}
      {/* ─────────────────────────────────────────── */}
      <div className="container">
        <a
          href={siteConfig.socialLinks.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="instagram-banner"
        >
          <span className="instagram-banner__icon">
            <Instagram size={22} />
          </span>

          <span>
            <strong>Follow @phronix.ai</strong>

            <span className="instagram-banner__sub">
              Project drops, team updates, and behind-the-scenes on Instagram
            </span>
          </span>

          <ArrowUpRight size={20} />
        </a>
      </div>
    </div>
  );
}