import { useState } from "react";
import SectionHeading from "./SectionHeading";
import { Modal } from "./ExperienceUI";
import { profile, projects } from "../data/portfolioData";

function ProjectVisual({ project }) {
  const shop = project.id === "shopnest";
  return (
    <div
      className={`project-visual ${shop ? "shop-visual" : "urban-visual"}`}
      data-tilt
      aria-hidden="true"
    >
      <div className="visual-header">
        <span>● ● ●</span>
        <span>{project.name.toLowerCase().replace(" ", "-")}.app</span>
        <span>↗</span>
      </div>
      <div className="mock-content">
        <div className="mock-top">
          <strong>
            {project.name}
            <span>.</span>
          </strong>
          <span>{shop ? "SHOP / CART" : "BOOK / CONNECT"}</span>
        </div>
        <div className="mock-hero">
          <div>
            <small>{shop ? "E-COMMERCE" : "SERVICE BOOKING"}</small>
            <b>{shop ? "Find your next favorite." : "Services, simplified."}</b>
            <i>{shop ? "Browse collection" : "Find a service"}</i>
          </div>
          <div className="mock-art">{shop ? "◈" : "✳"}</div>
        </div>
        <div className="mock-tiles">
          {(shop
            ? ["Products", "Cart", "Payments"]
            : ["Services", "Booking", "Live chat"]
          ).map((s, i) => (
            <div key={s}>
              <span>{["◫", "▤", "◉"][i]}</span>
              <b>{s}</b>
              <em />
            </div>
          ))}
        </div>
      </div>
      <span className="mock-label">
        CONCEPT PREVIEW · NOT A LIVE SCREENSHOT
      </span>
    </div>
  );
}
export default function Projects() {
  const [filter, setFilter] = useState("All"),
    [selected, setSelected] = useState(null);
  const visible = projects.filter((p) => filter === "All" || p.id === filter);
  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <SectionHeading
          id="projects-title"
          eyebrow="Selected work / 02"
          title="Ideas into interfaces."
          lead="Full-stack MERN applications, from React to the database."
        />
        <div className="project-filters" aria-label="Filter projects">
          {[
            ["All", "All work"],
            ["shopnest", "E-commerce"],
            ["urban-service", "Service booking"],
          ].map(([id, label]) => (
            <button
              className={`chip ${filter === id ? "selected" : ""}`}
              aria-pressed={filter === id}
              onClick={() => setFilter(id)}
              key={id}
            >
              {label}
            </button>
          ))}
        </div>
        <div
          className={`project-stack ${visible.length === 1 ? "single" : ""}`}
        >
          {visible.map((p) => (
            <article
              className="project-story"
              key={p.id}
              style={{ "--stack-index": projects.indexOf(p) }}
            >
              <div className="project-copy">
                <p className="eyebrow">
                  0{projects.indexOf(p) + 1} / {p.type}
                </p>
                <h3>
                  {p.name}
                  <span>.</span>
                </h3>
                <p>{p.description}</p>
                <ul className="project-card__highlights">
                  {p.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
                <ul className="chip-list">
                  {p.tech.map((t) => (
                    <li className="chip" key={t}>
                      {t}
                    </li>
                  ))}
                </ul>
                <div className="project-card__links">
                  <button
                    className="btn btn--primary btn--sm"
                    onClick={() => setSelected(p)}
                  >
                    Case study ↗
                  </button>
                  <a
                    className="btn btn--ghost btn--sm"
                    href={p.repoUrl || profile.github}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {p.repoUrl ? "Source code" : "GitHub profile"} ↗
                  </a>
                  {p.liveUrl ? (
                    <a
                      className="btn btn--ghost btn--sm"
                      href={p.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Live demo ↗
                    </a>
                  ) : (
                    <span className="small-note">Live demo not linked</span>
                  )}
                </div>
              </div>
              <ProjectVisual project={p} />
            </article>
          ))}
        </div>
      </div>
      {selected && (
        <Modal
          title={`${selected.name} / Case study`}
          onClose={() => setSelected(null)}
        >
          <p>{selected.description}</p>
          <ProjectVisual project={selected} />
          <h3>Architecture overview</h3>
          <div className="architecture">
            <span>React UI</span>
            <span>→</span>
            <span>Node / Express API</span>
            <span>→</span>
            <span>MongoDB</span>
          </div>
          <h3>Implemented features</h3>
          <ul className="project-card__highlights">
            {selected.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
          <p className="small-note">
            Architecture summary based on the supplied portfolio descriptions;
            conceptual preview, not a verified application screenshot.
          </p>
          <a
            className="btn btn--primary"
            href={selected.repoUrl || profile.github}
            target="_blank"
            rel="noreferrer"
          >
            {selected.repoUrl ? "Explore source" : "Explore GitHub"} ↗
          </a>
        </Modal>
      )}
    </section>
  );
}
