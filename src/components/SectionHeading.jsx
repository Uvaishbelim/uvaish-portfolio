import Reveal from "./Reveal";

export default function SectionHeading({ id, eyebrow, title, lead }) {
  return (
    <Reveal className="section-heading">
      <p className="section-heading__eyebrow">{eyebrow}</p>
      <h2 id={id} className="section-heading__title">
        {title}
      </h2>
      {lead && <p className="section-heading__lead">{lead}</p>}
    </Reveal>
  );
}