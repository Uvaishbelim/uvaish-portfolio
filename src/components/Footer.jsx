import { profile } from "../data/portfolioData";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p>
          © {new Date().getFullYear()} {profile.name}. Built with React and Vite.
        </p>
        <nav className="footer__links" aria-label="Footer">
          <a href={profile.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href="#top">Back to top</a>
        </nav>
      </div>
    </footer>
  );
}