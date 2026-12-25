import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import staticServices from "../../data/services";
import siteConfig from "../../data/siteConfig";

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
  const [services, setServices] = useState(staticServices);

  useEffect(() => {
    fetch(`${siteConfig.apiBaseUrl}/services`)
      .then((res) => {
        if (!res.ok) throw new Error(`Failed to load services: ${res.status}`);
        return res.json();
      })
      .then((data) => {
        if (data.services?.length > 0) setServices(data.services);
      })
      .catch((err) => console.error(err));
  }, []);

  return (
    <section className="section">
      <div className="container service-list">
        <div className="section-head">
          <h2>What we do</h2>
          <p>Every project includes a month of free support after launch.</p>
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
                  <h3>{service.name}</h3>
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
