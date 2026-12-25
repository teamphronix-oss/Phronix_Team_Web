import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { projects } from "../../data/projects";

// Order matters: the first and last tiles are full width.
const featured = ["sweeterjoy", "doctify", "oilgrid", "mahasahyadri"]
  .map((id) => projects.find((project) => project.id === id))
  .filter(Boolean);

export default function WorkSection() {
  return (
    <section className="work">
      <div className="container">
        <h2 className="visually-hidden">Our work</h2>
        <div className="work__grid">
          {featured.map((project) => (
            <Link to={`/downloads#${project.id}`} className={`work-tile work-tile--${project.id}`} key={project.id}>
              <div className="work-tile__text">
                <h3>{project.name}</h3>
                <p>{project.summary}</p>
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
