import { areas } from "../../data/home";

export default function AreasSection() {
  return (
    <section className="section section--soft">
      <div className="container">
        <div className="section-head areas__head">
          <p className="section-label">All-in-one powerhouse</p>
          <h2>
            More than just software. <br />
            We build, automate and grow digital businesses.
          </h2>
          <p>From AI agents to social growth, everything you need to launch, scale and dominate online.</p>
        </div>

        <div className="areas">
          {areas.map((area) => (
            <div className="areas__column" key={area.verb}>
              <div className="areas__title">
                <h3>{area.verb}</h3>
                <p>{area.tagline}</p>
              </div>
              {area.groups.map((group) => (
                <div className="areas__group" key={group.title}>
                  <h4>{group.title}</h4>
                  <p>{group.text}</p>
                  <ul>
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
