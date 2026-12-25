import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import SectionHeading from "../SectionHeading";
import { projects } from "../../data/projects";
import useApiData from "../../hooks/useApiData";

// Order matters: the first and last tiles are full width.
const featured = ["sweeterjoy", "doctify", "oilgrid", "mahasahyadri"]
  .map((id) => projects.find((project) => project.id === id))
  .filter(Boolean);

export default function WorkSection() {
  const settings = useApiData("/settings")?.settings;

  return (
    <section className="work">
      <div className="container">
        <SectionHeading
          label="Featured work"
          title={settings?.projectsTitle || "Digital products engineered for scale"}
          description={
            settings?.projectsDescription ||
            "From high-conversion e-commerce platforms to real-time analytics and custom mobile apps, explore our recent client builds."
          }
        />

        <div className="work__grid">
          {featured.map((project) => (
            <Link to={`/downloads#${project.id}`} className={`work-tile work-tile--${project.id}`} key={project.id}>
              <div className="work-tile__text">
                <h3>{project.name}</h3>
                <p>{project.summary}</p>
                <ArrowRight size={24} aria-hidden="true" />
              </div>
              <div className="work-tile__shot">
                <img src={project.screen || project.image} alt="" loading="lazy" />
              </div>
            </Link>
          ))}
        </div>

        <Link to="/downloads" className="text-link">
          See all projects <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  );
}
