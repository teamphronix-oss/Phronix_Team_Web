import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import DynamicIcon from "./DynamicIcon";
import withoutPrices from "../utils/withoutPrices";

// Splits tags that were pasted as one item ("AWS• HTML5") and drops repeats.
const cleanTags = (tags) => [
  ...new Set(tags.flatMap((t) => t.split("•")).map((t) => t.trim()).filter(Boolean)),
];

export default function ServiceCard({ service }) {
  const description = withoutPrices(service.description || service.shortDescription);
  const tags = cleanTags(service.features || service.technologies || []);

  return (
    <div className="card service-card service-card--minimal">
      <div className="service-card__top">
        <div className="service-card__icon-wrap">
          <DynamicIcon name={service.icon} size={22} strokeWidth={1.8} className="service-card__icon-svg" />
        </div>
      </div>
      <div className="service-card__body">
        <h3 className="service-card__title">{service.name}</h3>
        {description && <p className="service-card__desc">{description}</p>}
        {tags.length > 0 && (
          <div className="service-card__tags">
            {tags.map((f) => (
              <span className="tag" key={f}>
                {f}
              </span>
            ))}
          </div>
        )}
      </div>
      <div className="service-card__footer">
        <Link
          to="/contact"
          className="service-card__action-btn"
        >
          <span>Get Started</span>
          <ArrowUpRight size={15} />
        </Link>
      </div>
    </div>
  );
}
