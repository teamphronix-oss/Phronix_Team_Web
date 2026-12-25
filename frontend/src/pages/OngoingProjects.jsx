import { useEffect, useState } from "react";
import SectionHeading from "../components/SectionHeading";
import OngoingProjectCard from "../components/OngoingProjectCard";
import siteConfig from "../data/siteConfig";

const API = siteConfig.apiBaseUrl;
const API_ORIGIN = API.replace(/\/api$/, "");

export default function OngoingProjects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    fetch(`${API}/ongoing-projects`)
      .then((res) => {
        if (!res.ok) throw new Error(`Server replied ${res.status}`);
        return res.json();
      })
      .then((data) => {
        const mapped = (data.ongoingProjects || []).map((p) => ({
          ...p,
          startDate: p.start_date,
          expectedCompletion: p.expected_completion,
          image: p.image_url
            ? p.image_url.startsWith("http")
              ? p.image_url
              : `${API_ORIGIN}${p.image_url}`
            : `${import.meta.env.BASE_URL}assets/placeholder-project.svg`,
          technologies: Array.isArray(p.technologies) ? p.technologies : [],
        }));
        setProjects(mapped);
      })
      .catch((err) => {
        console.error("Failed to load ongoing projects:", err);
        setFailed(true);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="page-head-section section">
      <div className="container">
        <SectionHeading
          as="h1"
          label="In progress"
          title="What we’re building right now"
          description="A high-level look at active work. Client-confidential details, credentials, and source code are never shown here."
        />
        <div className="grid grid--3">
          {projects.map((p) => (
            <OngoingProjectCard key={p.id} project={p} />
          ))}
        </div>
        {!loading && projects.length === 0 && (
          <p className="empty-state">
            {failed
              ? "We couldn’t load our current projects. Please refresh the page."
              : "No ongoing projects to show right now."}
          </p>
        )}
      </div>
    </div>
  );
}