import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import staticServices from "../../data/services";
import { servicePromises } from "../../data/home";
import useApiData from "../../hooks/useApiData";
import { titleCase } from "../../utils/names";

// One line per service. A new service added in the admin panel still shows its
// name without one.
const summaries = {
  "website-development": "Built around how your customers buy.",
  "mobile-app-development": "For the work your team does on the move.",
  "ai-agent-bot-development": "Trained on your business data.",
  "social-media-content-creation": "Posts, reels and video, planned and made.",
  "product-listing": "Amazon, Flipkart, Meesho, Myntra and more.",
  "logo-designing": "Custom concepts, ready for print and screen.",
  "video-creation": "Animated stories with voiceover.",
};
const order = Object.keys(summaries);

const slugOf = (service) => service.slug || service.id;
const rank = (service) => {
  const position = order.indexOf(slugOf(service));
  return position === -1 ? order.length : position;
};

export default function ServicesSection() {
  const loaded = useApiData("/services")?.services;
  const services = loaded?.length > 0 ? loaded : staticServices;

  return (
    <section className="section section--soft">
      <div className="container service-list">
        <div className="section-head">
          <p className="section-label">What we do</p>
          <h2>Services built around real product needs</h2>
          <p>
            From first prototype to the campaign that fills it: full-stack engineering and AI integration under one
            roof, one team.
          </p>
          <ul className="service-list__promises">
            {servicePromises.map((promise) => (
              <li key={promise}>
                <Check size={18} aria-hidden="true" /> {promise}
              </li>
            ))}
          </ul>
          <Link to="/services" className="text-link">
            See every service <ArrowRight size={16} />
          </Link>
        </div>

        <ul className="service-list__rows">
          {[...services]
            .sort((a, b) => rank(a) - rank(b))
            .map((service) => (
              <li key={service.id}>
                <Link to={`/services#${service.pillar}`}>
                  <h3>{titleCase(service.name)}</h3>
                  <p>{summaries[slugOf(service)]}</p>
                  <ArrowRight size={20} aria-hidden="true" />
                </Link>
              </li>
            ))}
        </ul>
      </div>
    </section>
  );
}
