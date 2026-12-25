import { useState } from "react";
import { sampleReport } from "../../data/home";

const { clicks, stats } = sampleReport;
const TOP = 300;
const LINES = [200, 100, 0];

export default function CampaignReport() {
  // The day being pointed at. The newest day keeps its number on show otherwise.
  const [activeDay, setActiveDay] = useState(null);
  const last = clicks.length - 1;
  const shownDay = activeDay ?? last;

  const handleKeyDown = (e) => {
    const step = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (!step) return;
    e.preventDefault();
    setActiveDay(Math.min(last, Math.max(0, shownDay + step)));
  };

  return (
    <div className="report">
      <p className="section-label">Campaigns, managed end to end</p>
      <h3>What running your ads actually looks like</h3>
      <p className="report__intro">
        A sample of the kind of reporting every paid campaign we run gets: tracked, attributed, and reviewed with you,
        not just handed off.
      </p>

      <div className="report__panel">
        <div className="report__head">
          <h4>Clicks per day, last 14 days</h4>
          <span className="report__tag">Sample data</span>
        </div>

        <div
          className="chart"
          role="img"
          tabIndex={0}
          aria-label={`Bar chart with sample data. Clicks rise from ${clicks[0]} on day 1 to ${clicks[last]} on day ${clicks.length}.`}
          onKeyDown={handleKeyDown}
          onPointerLeave={(e) => e.pointerType !== "touch" && setActiveDay(null)}
          onBlur={() => setActiveDay(null)}
        >
          {LINES.map((value) => (
            <span className="chart__line" key={value} style={{ top: `${(1 - value / TOP) * 100}%` }}>
              {value > 0 && value}
            </span>
          ))}
          <div className="chart__bars">
            {clicks.map((value, day) => (
              <div
                className={`chart__day ${day === shownDay ? "is-shown" : ""}`}
                key={day}
                onPointerEnter={() => setActiveDay(day)}
              >
                <span className="chart__bar" style={{ height: `${(value / TOP) * 100}%` }}>
                  {day === shownDay && (
                    <span className="chart__value">
                      <strong>{value}</strong>
                      {activeDay !== null && ` on day ${day + 1}`}
                    </span>
                  )}
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="chart__days" aria-hidden="true">
          <span>Day 1</span>
          <span>Day 14</span>
        </div>

        <div className="visually-hidden">
          <table>
            <caption>Clicks per day, sample data</caption>
            <tbody>
              {clicks.map((value, day) => (
                <tr key={day}>
                  <th scope="row">Day {day + 1}</th>
                  <td>{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <dl className="report__stats">
          {stats.map((stat) => (
            <div key={stat.label}>
              <dt>{stat.label}</dt>
              <dd>{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
