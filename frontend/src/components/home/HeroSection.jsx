import { Link } from "react-router-dom";
import StartProjectButton from "../StartProjectButton";
import PhoenixCanvas from "./PhoenixCanvas";

export default function HeroSection() {
  return (
    <section className="hero">
      <div className="container hero__inner">
        <div className="hero__content">
          <h1>Everything your business needs to rise</h1>
          <p className="hero__lede">
            Websites, apps, AI, branding, video and marketing, all from one team in Nashik.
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
