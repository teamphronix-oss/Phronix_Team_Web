import { useEffect, useState } from "react";
import { Linkedin } from "lucide-react";
import { sizedImage } from "../utils/images";
import siteConfig from "../data/siteConfig";

// Returns a safe LinkedIn profile link, or "" when what was typed in the admin
// panel can't be one (misspelled site, missing "/in/"), so a card never opens a
// broken page. Also adds a missing "https://".
function linkedInUrl(value) {
  const trimmed = (value || "").trim();
  if (!trimmed) return "";
  try {
    const url = new URL(/^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`);
    const isLinkedIn = /(^|\.)linkedin\.com$/i.test(url.hostname);
    return isLinkedIn && /^\/(in|company)\/[^/]+/i.test(url.pathname) ? url.href : "";
  } catch {
    return "";
  }
}

export default function TeamGrid() {
  const [team, setTeam] = useState([]);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    fetch(`${siteConfig.apiBaseUrl}/team`)
      .then((res) => {
        if (!res.ok) throw new Error(`Failed to load team: ${res.status}`);
        return res.json();
      })
      .then((data) => setTeam(data.team || []))
      .catch((err) => {
        console.error(err);
        setFailed(true);
      });
  }, []);

  if (failed) {
    return <p className="empty-state">We couldn't load the team right now. Please refresh the page.</p>;
  }

  return (
    <div className="team-grid">
      {team.map((member) => {
        const profileUrl = linkedInUrl(member.linkedin);
        return (
          <div className="team-member" key={member.id}>
            <img src={sizedImage(member.image, 600)} alt={member.name} />
            <h3>{member.name}</h3>
            <p>{member.role?.trim()}</p>
            {profileUrl && (
              <a href={profileUrl} target="_blank" rel="noopener noreferrer" aria-label={`${member.name} on LinkedIn`}>
                <Linkedin size={16} /> LinkedIn
              </a>
            )}
          </div>
        );
      })}
    </div>
  );
}
