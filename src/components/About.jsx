import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { education, projects, profile } from "../data/portfolioData";

export default function About() {
  const facts = [
    { label: "Location", value: profile.location },
    { label: "Education", value: "BE Information Technology, 2024" },
    { label: "Training", value: "MERN Stack, Tops Technologies" },
    { label: "Featured projects", value: `${projects.length} full-stack MERN applications` },
  ];

  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container">
        <SectionHeading id="about-title" eyebrow="About me" title="Developer, builder, always learning" />

        <div className="about__grid">
          <Reveal className="about__text">
            <p>
              I'm <strong>{profile.name}</strong>, a MERN stack developer based in Ahmedabad, Gujarat.
              I graduated with a BE in Information Technology from{" "}
              <strong>{education[0].place.split(",")[0]}</strong> in 2024 and completed MERN Stack
              training at <strong>{education[1].place}</strong>.
            </p>
            <p>
              I enjoy turning ideas into complete web applications: designing the interface in React,
              building the server with Node.js and Express, and modelling data in MongoDB. My projects
              include an e-commerce app with a test payment flow and a service booking platform with
              real-time communication.
            </p>
            <p>
              I pair solid MERN fundamentals with AI-assisted development tools, and I'm looking for
              opportunities to keep growing as a full-stack developer.
            </p>
          </Reveal>

          <Reveal delay={120}>
            <dl className="about__facts">
              {facts.map((fact) => (
                <div className="fact-card" key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}