import { Link } from "react-router-dom";
import StartProjectButton from "../StartProjectButton";
import sweeterJoy from "../../assets/projects/sweeter-joy.webp";

const facts = [
  { title: "Full source code ownership", text: "Everything we build is yours." },
  { title: "1 month of free support", text: "Included after every launch." },
  { title: "Quick replies", text: "Within one business day." },
  { title: "Based in Nashik, India", text: "Mon – Sat, 10 AM – 7 PM IST." },
];

export default function HeroSection() {
  return (
    <section className="hero">
      <div className="container hero__inner">
        <div className="hero__content">
          <h1>Websites, software and marketing from one team</h1>
          <p className="hero__lede">
            Phronix is a software and digital marketing agency in Nashik. We build websites,
            apps and business software, then help customers find them.
          </p>
          <div className="hero__actions">
            <StartProjectButton />
            <Link to="/downloads" className="btn btn--outline">
              See our work
            </Link>
          </div>
        </div>

        <Link to="/downloads#sweeterjoy" className="hero__shot">
          <img
            src={sweeterJoy}
            alt="Homepage of Sweeter Joy, a homemade chocolate brand"
            width="1200"
            height="675"
          />
          <span className="hero__shot-caption">
            <strong>Sweeter Joy</strong>
            <span>Website for a chocolate brand in Nashik</span>
          </span>
        </Link>
      </div>

      <div className="container">
        <ul className="hero__facts">
          {facts.map((fact) => (
            <li key={fact.title}>
              <strong>{fact.title}</strong>
              <span>{fact.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
