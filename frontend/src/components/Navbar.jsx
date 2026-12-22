import { Braces, GitBranch } from 'lucide-react';

export const REPO = 'https://github.com/El-AlamiYassine/formatConverter';

export default function Navbar() {
  return (
    <nav className="nav">
      <a href="#home" className="logo"><Braces /> FormatConverter</a>
      <div className="links">
        <a href="#home">Accueil</a><a href="#converter">Convertisseur</a><a href="#about">À propos</a>
        <a className="btn" href={REPO} target="_blank" rel="noreferrer"><GitBranch size={16} /> GitHub</a>
      </div>
    </nav>
  );
}
