import SectionHeading from "../components/SectionHeading";
import AboutSection from "../components/AboutSection";
import TeamGrid from "../components/TeamGrid";

export default function Team() {
  return (
    <>
      <AboutSection as="h1" className="page-head-section section" />
      <section className="section section--soft">
        <div className="container">
          <SectionHeading label="Meet the team" title="The people you’ll actually work with" />
          <TeamGrid />
        </div>
      </section>
    </>
  );
}
