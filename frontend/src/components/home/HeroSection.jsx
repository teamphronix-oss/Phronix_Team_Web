import { Link } from "react-router-dom";
import StartProjectButton from "../StartProjectButton";
import PhoenixCanvas from "./PhoenixCanvas";

export default function HeroSection() {
  return (
    <section className="hero">
      <div className="container hero__inner">
        <div className="hero__content">
          <p className="section-label">Software, marketing and growth</p>
          <h1>Everything your business needs to rise</h1>
          <p className="hero__lede">
            Phronix is a software and marketing agency in Nashik. We build websites, apps and AI systems, then scale
            them with SEO, paid ads and branding.
          </p>
          <div className="hero__actions">
            <StartProjectButton />
            <Link to="/downloads" className="btn btn--outline">
              See our work
            </Link>
          </div>
        </div>
        <PhoenixCanvas />
      </div>
    </section>
  );
}
