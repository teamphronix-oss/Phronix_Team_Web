import SectionHeading from "../SectionHeading";
import CampaignReport from "./CampaignReport";
import { marketingPillars } from "../../data/home";

export default function MarketingSection() {
  return (
    <section className="section section--soft">
      <div className="container marketing">
        <div>
          <SectionHeading
            label="Marketing and growth"
            title="We don’t just ship it. We sell it."
            description="Engineering gets a product live. Marketing gets it in front of the people who’ll actually buy it. We run both under one roof, so the site we build and the campaigns that drive to it are never working from two different playbooks."
          />
          <ul className="marketing__pillars">
            {marketingPillars.map((pillar) => (
              <li key={pillar.title}>
                <h3>{pillar.title}</h3>
                <p>{pillar.text}</p>
              </li>
            ))}
          </ul>
        </div>
        <CampaignReport />
      </div>
    </section>
  );
}
