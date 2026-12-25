import { useEffect, useState } from "react";
import SectionHeading from "../SectionHeading";
import DynamicIcon from "../DynamicIcon";
import siteConfig from "../../data/siteConfig";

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
    <section className="section section--soft">
      <div className="container">
        <SectionHeading
          title="Why work with us"
          description="You deal directly with the people building your product, and you own the code at the end."
        />

        <div className="why-grid">
          {features.map((feature) => (
            <div key={feature.id}>
              <DynamicIcon name={feature.icon} size={20} strokeWidth={1.8} className="why-grid__icon" />
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
