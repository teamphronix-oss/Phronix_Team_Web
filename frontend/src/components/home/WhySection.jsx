import { useEffect, useState } from "react";
import DynamicIcon from "../DynamicIcon";
import siteConfig from "../../data/siteConfig";
import "../../styles/home/why.css";

// Shown until the /why-features API responds, or if it is unavailable.
const defaultFeatures = [
  { id: "f1", icon: "Layers", title: "Modular Architecture", description: "Clean, composable systems that scale without a rewrite." },
  { id: "f2", icon: "Gauge", title: "Performance First", description: "Optimized for Core Web Vitals and real-world speed." },
  { id: "f3", icon: "ShieldCheck", title: "Secure by Default", description: "Security best practices baked into every build." },
  { id: "f4", icon: "Code2", title: "Clean, Typed Code", description: "Documented, maintainable codebases that are easy to extend." },
  { id: "f5", icon: "GitBranch", title: "Full Ownership", description: "You get the complete source, with no lock-in." },
  { id: "f6", icon: "Headphones", title: "Real Support", description: "Direct access to the engineers who actually built it." },
];

export default function WhySection() {
  const [features, setFeatures] = useState(defaultFeatures);

  useEffect(() => {
    fetch(`${siteConfig.apiBaseUrl}/why-features`)
      .then((res) => {
        if (!res.ok) {
          throw new Error(`Failed to load why features: ${res.status}`);
        }
        return res.json();
      })
      .then((data) => {
        if (data.features?.length > 0) setFeatures(data.features);
      })
      .catch((err) => {
        console.error("Failed to load Why Phronix features:", err);
      });
  }, []);
  return (
    <>
      <section className="section why">
        <div className="container why__grid">
          <div className="why__intro">
            <span className="eyebrow">Why Phronix?</span>
            <h2 className="why__title">
              Built <span className="hero__title-gold">Right</span>,<br />
              Built to <span className="hero__title-gold">Last</span>.
            </h2>
            <p>
              You work directly with the engineers building your product, with
              clear communication and code you actually own. No black boxes, no
              hand-offs mid-project.
            </p>
          </div>

          <div className="why__features">
  {features.map((feature) => {
    return (
      <div className="why-feature" key={feature.id}>
        <div className="why-feature__icon">
          <DynamicIcon name={feature.icon} size={20} strokeWidth={1.8} />
        </div>

        <h4>{feature.title}</h4>
        <p>{feature.description}</p>
      </div>
    );
  })}
</div>
        </div>
      </section>

    </>
  );
}
