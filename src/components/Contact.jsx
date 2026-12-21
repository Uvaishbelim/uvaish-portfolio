import { ContactForm } from "./ExperienceUI";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { GithubIcon, LinkedinIcon, MailIcon, MapPinIcon } from "./Icons";
import { profile } from "../data/portfolioData";

export default function Contact() {
  const channels = [
    {
      label: "LinkedIn",
      value: "Connect with me",
      href: profile.linkedin,
      icon: <LinkedinIcon />,
    },
    {
      label: "GitHub",
      value: "github.com/Uvaishbelim",
      href: profile.github,
      icon: <GithubIcon />,
    },
    ...(profile.email
      ? [{ label: "Email", value: profile.email, href: `mailto:${profile.email}`, icon: <MailIcon /> }]
      : []),
  ];

  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="container contact__grid">
        <div>
          <SectionHeading id="contact-title" eyebrow="Contact" title="Let's work together" />
          <Reveal className="contact__intro">
            <p>
              I'm open to new opportunities and conversations about web development. The quickest way
              to reach me is through LinkedIn, and you're welcome to browse my code on GitHub.
            </p>
          </Reveal><ContactForm />
        </div>

        <Reveal delay={120}>
          <address className="contact__list">
            {channels.map((channel) => (
              <a
                className="contact-card"
                href={channel.href}
                key={channel.label}
                {...(channel.href.startsWith("http")
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
              >
                <span className="contact-card__icon">{channel.icon}</span>
                <span>
                  <span className="contact-card__label">{channel.label}</span>
                  <br />
                  <span className="contact-card__value">{channel.value}</span>
                </span>
              </a>
            ))}

            <div className="contact-card">
              <span className="contact-card__icon">
                <MapPinIcon />
              </span>
              <span>
                <span className="contact-card__label">Location</span>
                <br />
                <span className="contact-card__value">{profile.location}</span>
              </span>
            </div>
          </address>
        </Reveal>
      </div>
    </section>
  );
}