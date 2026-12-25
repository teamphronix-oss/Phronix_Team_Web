import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import SectionHeading from "../SectionHeading";
import pageGalleries from "../../data/pageGalleries";

function PageGallery({ id, title, project, pages, more }) {
  const rowRef = useRef(null);
  const [edge, setEdge] = useState("start"); // the end the row is resting at, if any

  const handleScroll = () => {
    const { scrollLeft, clientWidth, scrollWidth } = rowRef.current;
    if (scrollLeft < 8) setEdge("start");
    else setEdge(scrollLeft + clientWidth > scrollWidth - 8 ? "end" : "");
  };

  const move = (direction) => {
    const row = rowRef.current;
    row.scrollBy({ left: direction * row.clientWidth * 0.85 });
  };

  return (
    <div className="gallery">
      <div className="gallery__head">
        <h3 id={`gallery-${id}`}>{title}</h3>
        <p>
          Shown: <Link to={`/downloads#${project.id}`}>{project.name}</Link>
        </p>
        <div className="gallery__arrows">
          <button type="button" aria-label="Earlier pages" aria-disabled={edge === "start"} onClick={() => move(-1)}>
            <ArrowLeft size={20} />
          </button>
          <button type="button" aria-label="More pages" aria-disabled={edge === "end"} onClick={() => move(1)}>
            <ArrowRight size={20} />
          </button>
        </div>
      </div>

      <ul
        className={`gallery__row gallery__row--${id}`}
        ref={rowRef}
        tabIndex={0}
        aria-labelledby={`gallery-${id}`}
        onScroll={handleScroll}
      >
        {pages.map((page) => (
          <li key={page.name}>
            <img src={page.image} alt="" width="1200" height="600" loading="lazy" />
            {page.name}
          </li>
        ))}
      </ul>

      <p className="gallery__more">
        <strong>We also build:</strong> {more.join(", ")}.
      </p>
    </div>
  );
}

export default function PagesSection() {
  return (
    <section className="section pages">
      <div className="container">
        <SectionHeading
          label="Complete page architecture"
          title="15+ essential pages crafted for business success"
          description="Real screens from two sites we built, plus more pages we can add."
        />
        {pageGalleries.map((gallery) => (
          <PageGallery key={gallery.id} {...gallery} />
        ))}
      </div>
    </section>
  );
}
