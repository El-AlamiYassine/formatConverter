import { REPO } from './Navbar';

export function About() {
  return (
    <section id="about" className="about">
      <h2>À propos</h2>
      <p>FormatConverter est une plateforme de conversion de données basée sur une architecture microservices avec Spring Boot et React.js.</p>
    </section>
  );
}

export default function Footer() {
  return (
    <footer>
      <strong>FormatConverter</strong>
      <span>React, Vite, Axios, Spring Boot, Spring Cloud Gateway</span>
      <a href={REPO} target="_blank" rel="noreferrer">GitHub</a>
      <span>© {new Date().getFullYear()} FormatConverter</span>
    </footer>
  );
}
