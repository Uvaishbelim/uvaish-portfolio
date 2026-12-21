import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { skillGroups } from "../data/portfolioData";

export default function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <div className="container">
        <SectionHeading
          id="skills-title"
          eyebrow="Technical skills"
          title="Technologies I work with"
          lead="The tools and technologies I've used across my MERN stack projects."
        />

        <div className="tech-marquee" aria-label="Technology stack"><div className="tech-track">{[0,1].map(i=><div className="tech-strip" key={i} aria-hidden={i===1?true:undefined}>{["React","Node.js","MongoDB","Express","JavaScript","Redux","Socket.io","GitHub"].map((t,j)=><span key={t}><b>{["⚛","⬡","◈","↔","JS","◉","⌁","⌘"][j]}</b>{t}</span>)}</div>)}</div></div><div className="skills__grid">
          {skillGroups.map((group, index) => (
            <Reveal as="article" className="skill-card" delay={index * 100} key={group.title}>
              <span className="skill-index">0{index+1} /</span><h3 className="skill-card__title">{group.title}</h3>
              <p className="skill-card__desc">{group.description}</p>
              <ul className="chip-list" aria-label={`${group.title} skills`}>
                {group.items.map((item) => (
                  <li className="chip" key={item}>
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}