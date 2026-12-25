import { useRef, useState } from "react";
import SectionHeading from "../SectionHeading";
import StartProjectButton from "../StartProjectButton";
import { toolkit } from "../../data/home";

const countOf = (group) => group.lists.reduce((total, list) => total + list.items.length, 0);
const total = toolkit.reduce((sum, group) => sum + countOf(group), 0);

export default function ToolkitSection() {
  const [activeId, setActiveId] = useState(toolkit[0].id);
  const tabs = useRef({});

  const handleKeyDown = (e) => {
    const step = { ArrowUp: -1, ArrowLeft: -1, ArrowDown: 1, ArrowRight: 1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const index = toolkit.findIndex((group) => group.id === activeId);
    const next = toolkit[(index + step + toolkit.length) % toolkit.length];
    setActiveId(next.id);
    tabs.current[next.id].focus();
  };

  return (
    <section className="section">
      <div className="container">
        <SectionHeading
          label="Toolkit and stack"
          title="Everything we build into your product"
          description="A complete ecosystem spanning intelligent AI capabilities, modern web infrastructure, and conversion-focused marketing tools."
        />

        <div className="toolkit">
          <div className="toolkit__tabs" role="tablist" aria-label="Toolkit" onKeyDown={handleKeyDown}>
            {toolkit.map((group) => (
              <button
                key={group.id}
                ref={(node) => {
                  tabs.current[group.id] = node;
                }}
                type="button"
                role="tab"
                id={`toolkit-tab-${group.id}`}
                aria-controls={`toolkit-${group.id}`}
                aria-selected={group.id === activeId}
                tabIndex={group.id === activeId ? 0 : -1}
                onClick={() => setActiveId(group.id)}
              >
                {group.name} <span>{countOf(group)}</span>
              </button>
            ))}
          </div>

          <div className="toolkit__panels">
            {toolkit.map((group) => (
              <div
                key={group.id}
                role="tabpanel"
                id={`toolkit-${group.id}`}
                aria-labelledby={`toolkit-tab-${group.id}`}
                hidden={group.id !== activeId}
              >
                <p className="toolkit__intro">{group.intro}</p>
                {group.lists.map((list, i) => (
                  <div className="toolkit__list" key={list.title || i}>
                    {list.title && <h3>{list.title}</h3>}
                    <ul>
                      {list.items.map((item) =>
                        item.text ? (
                          <li key={item.name}>
                            <strong>{item.name}</strong>
                            {item.text}
                          </li>
                        ) : (
                          <li key={item}>{item}</li>
                        )
                      )}
                    </ul>
                  </div>
                ))}
              </div>
            ))}
          </div>

          <div className="toolkit__start">
            <p>
              <strong>{total}</strong> tools, one platform
            </p>
            <StartProjectButton className="btn btn--outline">Start building with Phronix</StartProjectButton>
          </div>
        </div>
      </div>
    </section>
  );
}
