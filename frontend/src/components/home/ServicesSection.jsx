import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import SectionHeading from "../SectionHeading";
import staticServices from "../../data/services";
import siteConfig from "../../data/siteConfig";

const pillars = [
  { key: "build", title: "Build", text: "Websites, apps, business software and design." },
  { key: "grow", title: "Grow", text: "Marketing that helps customers find you and buy." },
  { key: "automate", title: "Automate", text: "AI agents and chatbots that take over repetitive work." },
];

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
    <section className="section section--soft">
      <div className="container">
        <SectionHeading
          title="What we do"
          description="Hire us for one piece or the whole job. Every service has a price range you can see up front."
        />

        <div className="grid grid--3">
          {pillars.map((pillar) => (
            <div className="card pillar-card" key={pillar.key}>
              <h3>{pillar.title}</h3>
              <p>{pillar.text}</p>
              <ul>
                {services
                  .filter((service) => service.pillar === pillar.key)
                  .map((service) => (
                    <li key={service.id}>{service.name}</li>
                  ))}
              </ul>
              <Link to={`/services#${pillar.key}`} className="text-link">
                See prices <ArrowRight size={16} />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
