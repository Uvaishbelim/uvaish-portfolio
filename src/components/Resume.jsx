import { useState } from "react";
import { Modal } from "./ExperienceUI";
import Reveal from "./Reveal";
import { DownloadIcon } from "./Icons";
import { profile } from "../data/portfolioData";

export default function Resume() {
  const [preview,setPreview]=useState(false);
  return (
    <section id="resume" className="section section--tight" aria-labelledby="resume-title">
      <div className="container">
        <Reveal className="resume-card">
          <div>
            <h2 id="resume-title">Want the full picture?</h2>
            <p>Download my résumé for a complete overview of my education, training and projects.</p>
          </div>
          <div className="resume-actions"><button className="btn btn--ghost" onClick={()=>setPreview(true)}>Preview résumé</button><a className="btn btn--primary" href={profile.resumeUrl} download={profile.resumeFileName}>
            <DownloadIcon /> Download résumé (PDF)
          </a></div>
        </Reveal>
        {preview&&<Modal title="Résumé preview" onClose={()=>setPreview(false)}><iframe className="resume-frame" src={profile.resumeUrl} title="Résumé PDF"/><a href={profile.resumeUrl} target="_blank" rel="noreferrer">Open PDF in a new tab ↗</a></Modal>}
      </div>
    </section>
  );
}