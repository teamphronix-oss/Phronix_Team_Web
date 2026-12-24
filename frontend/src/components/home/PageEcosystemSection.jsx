import SectionHeading from "../SectionHeading";
import sweeterJoy from "../../assets/projects/sweeter-joy.webp";
import sweeterJoy1 from "../../assets/projects/sweeter-joy1.webp";
import sweeterJoy2 from "../../assets/projects/sweeter-joy2.webp";
import sweeterJoy3 from "../../assets/projects/sweeter-joy3.webp";
import sweeterJoy4 from "../../assets/projects/sweeter-joy4.webp";
import sweeterJoy5 from "../../assets/projects/sweeter-joy5.webp";
import sweeterJoy6 from "../../assets/projects/sweeter-joy6.webp";
import sweeterJoy7 from "../../assets/projects/sweeter-joy7.webp";
import sweeterJoy8 from "../../assets/projects/sweeter-joy8.webp";
import sweeterJoy9 from "../../assets/projects/sweeter-joy9.webp";
import sweeterJoy10 from "../../assets/projects/sweeter-joy10.webp";
import mahasahyadri1 from "../../assets/projects/mahasahyadri1.webp";
import mahasahyadri2 from "../../assets/projects/mahasahyadri2.webp";
import mahasahyadri3 from "../../assets/projects/mahasahyadri3.webp";
import mahasahyadri4 from "../../assets/projects/mahasahyadri4.webp";
import mahasahyadri5 from "../../assets/projects/mahasahyadri5.webp";
import mahasahyadri6 from "../../assets/projects/mahasahyadri6.webp";
import mahasahyadri7 from "../../assets/projects/mahasahyadri7.webp";
import mahasahyadri8 from "../../assets/projects/mahasahyadri8.webp";
import mahasahyadri9 from "../../assets/projects/mahasahyadri9.webp";
import mahasahyadri10 from "../../assets/projects/mahasahyadri10.webp";
import mahasahyadri11 from "../../assets/projects/mahasahyadri11.webp";
import "../../styles/home/page-ecosystem.css";

const sweeterJoyPages = [
  { tag: "Home page", image: sweeterJoy },
  { tag: "About the brand", image: sweeterJoy1 },
  { tag: "Promo banner", image: sweeterJoy2 },
  { tag: "Product collection", image: sweeterJoy3 },
  { tag: "Brand video", image: sweeterJoy4 },
  { tag: "Highlights", image: sweeterJoy5 },
  { tag: "Customer reviews", image: sweeterJoy6 },
  { tag: "Photo gallery", image: sweeterJoy7 },
  { tag: "FAQ", image: sweeterJoy8 },
  { tag: "Contact form", image: sweeterJoy9 },
  { tag: "Footer", image: sweeterJoy10 },
];

const mahasahyadriPages = [
  { tag: "Breaking news", image: mahasahyadri1 },
  { tag: "All news", image: mahasahyadri2 },
  { tag: "Forts", image: mahasahyadri3 },
  { tag: "Featured story slider", image: mahasahyadri4 },
  { tag: "Temples", image: mahasahyadri5 },
  { tag: "Forest", image: mahasahyadri6 },
  { tag: "Wildlife", image: mahasahyadri7 },
  { tag: "My Trek", image: mahasahyadri8 },
  { tag: "Footer", image: mahasahyadri9 },
  { tag: "Reader feedback", image: mahasahyadri10 },
  { tag: "Comments", image: mahasahyadri11 },
];

const numbered = (pages, offset) =>
  pages.map((page, i) => ({ ...page, num: String(offset + i + 1).padStart(2, "0") }));

const row1Pages = numbered(sweeterJoyPages, 0);
const row2Pages = numbered(mahasahyadriPages, sweeterJoyPages.length);

function EcosystemCard({ item }) {
  return (
    <div className="pe-card">
      <div className="pe-card__header">
        <span className="pe-card__tag">{item.tag}</span>
        <span className="pe-card__num">{item.num}</span>
      </div>

      <div className="pe-card__viewport">
        <img src={item.image} alt={`${item.tag} page`} loading="lazy" />
      </div>
    </div>
  );
}

export default function PageEcosystemSection() {
  return (
    <section className="section page-ecosystem">
      <div className="container">
        <SectionHeading
          eyebrow="Real Pages, Real Clients"
          title="A look inside sites we've built"
          description="Top row: Sweeter Joy, a homemade chocolate brand. Bottom row: Mahasahyadri, a news and trekking portal."
        />
      </div>

      {/* Row 1: forward Marquee */}
      <div className="pe-marquee">
        <div className="pe-marquee__track">
          {[...row1Pages, ...row1Pages].map((item, i) => (
            <EcosystemCard item={item} key={`row1-${i}`} />
          ))}
        </div>
      </div>

      {/* Row 2: reverse Marquee */}
      <div className="pe-marquee pe-marquee--reverse">
        <div className="pe-marquee__track pe-marquee__track--reverse">
          {[...row2Pages, ...row2Pages].map((item, i) => (
            <EcosystemCard item={item} key={`row2-${i}`} />
          ))}
        </div>
      </div>
    </section>
  );
}
