import SectionHeading from "../components/SectionHeading";
import AboutSection from "../components/AboutSection";
import TeamGrid from "../components/TeamGrid";

export default function Team() {
  return (
    <>
      <AboutSection />
      <section className="section section--soft">
        <div className="container">
          <SectionHeading title="The people you'll work with" />
          <TeamGrid />
        </div>
      </section>
    </>
  );
}
