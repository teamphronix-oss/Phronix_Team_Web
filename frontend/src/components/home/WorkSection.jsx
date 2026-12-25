import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import SectionHeading from "../SectionHeading";
import { projects } from "../../data/projects";

export default function WorkSection() {
  return (
    <section className="section">
      <div className="container">
        <SectionHeading
          title="Recent work"
          description="Websites, business software and learning tools built for real clients."
        />

        <div className="grid grid--3">
          {projects.slice(0, 3).map((project) => (
            <Link to={`/downloads#${project.id}`} className="card work-card" key={project.id}>
              <img src={project.image} alt="" loading="lazy" />
              <div className="work-card__body">
                <span className="work-card__category">{project.category}</span>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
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
