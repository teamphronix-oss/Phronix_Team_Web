import { Link } from "react-router-dom";
import DynamicIcon from "../DynamicIcon";
import StartProjectButton from "../StartProjectButton";
import { included } from "../../data/home";

export default function IncludedSection() {
  return (
    <section className="section included-section">
      <div className="container included">
        <div className="included__pitch">
          <h2>
            Pay once. <br />
            Own it forever. <br />
            Built to last.
          </h2>
          <p>
            Launch your digital product with confidence. Get continuous improvements, compatibility updates, bug fixes,
            and expert support from the team that built it.
          </p>
          <p className="included__care">
            <strong>1 month free</strong>
            Phronix Care: support and updates after launch
          </p>
          <div className="hero__actions">
            <StartProjectButton>Get started</StartProjectButton>
            <Link to="/downloads" className="btn btn--outline">
              See our work
            </Link>
          </div>
        </div>

        <div className="included__features">
          <h3>Top-notch features included</h3>
          <p>Everything you need for a smooth, professional build, with no extra cost and no hidden hassle.</p>
          <ul>
            {included.map((feature) => (
              <li key={feature.title}>
                <DynamicIcon name={feature.icon} size={22} strokeWidth={1.8} aria-hidden="true" />
                <div>
                  <h4>{feature.title}</h4>
                  <p>{feature.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
