import SectionHeading from "./SectionHeading";
import useApiData from "../hooks/useApiData";

// Shown until the admin panel's own text loads, or if it cannot be reached.
const defaultTitle = "A small studio, deliberately.";
const defaultDescription =
  "We keep the team small so every project gets senior attention from the first architecture decision to the last production deploy. We work across web, mobile, cloud, and AI, but the discipline stays the same: understand the problem before writing a line of code.";
const defaultPoints = [
  {
    id: "p1",
    title: "Product-first thinking",
    description: "We ask what the software needs to do before we ask what stack to use.",
  },
  {
    id: "p2",
    title: "Senior engineers only",
    description: "No hand-off to juniors mid-project. The people who scope it, build it.",
  },
  {
    id: "p3",
    title: "Built to last",
    description: "Clean, documented, maintainable code because we often maintain it too.",
  },
];

export default function AboutSection({ as = "h2", className = "section section--soft" }) {
  const settings = useApiData("/settings")?.settings;
  const loadedPoints = useApiData("/about-points")?.points;
  const points = loadedPoints?.length > 0 ? loadedPoints : defaultPoints;

  return (
    <section className={className}>
      <div className="container">
        <div className="about">
          <SectionHeading as={as} label="About Phronix" title={settings?.aboutTitle || defaultTitle} />
          <p className="about__text">{settings?.aboutDescription || defaultDescription}</p>
        </div>
        <ul className="pillars">
          {points.map((point) => (
            <li key={point.id}>
              <h3>{point.title}</h3>
              <p>{point.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
