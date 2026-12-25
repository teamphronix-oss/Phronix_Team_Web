import { clients, stats } from "../../data/home";

export default function ProofSection() {
  return (
    <section className="proof">
      <div className="container">
        <div className="proof__intro">
          <div>
            <h2>Building the future with technology, marketing and AI</h2>
            <p>
              From early prototypes to production-grade platforms, and from SEO to paid campaigns, one team carries the
              work end to end.
            </p>
          </div>
          <ul className="proof__stats">
            {stats.map((stat) => (
              <li key={stat.label}>
                <strong>{stat.value}</strong> {stat.label}
              </li>
            ))}
          </ul>
        </div>

        <h3>Projects handed over to</h3>
        <ul className="proof__clients">
          {clients.map((client) => (
            <li key={client.name}>
              <img src={client.logo} alt="" width="72" height="72" />
              {client.name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
