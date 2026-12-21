import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { education } from "../data/portfolioData";

export default function Education() {
  return (
    <section id="education" className="section" aria-labelledby="education-title">
      <div className="container">
        <SectionHeading
          id="education-title"
          eyebrow="Education & training"
          title="My learning path"
        />

        <ol className="timeline">
          {education.map((item, index) => (
            <Reveal as="li" className="timeline__item" delay={index * 120} key={item.id}>
              <p className="timeline__meta">{item.meta}</p>
              <h3 className="timeline__title">{item.title}</h3>
              <p className="timeline__place">{item.place}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}