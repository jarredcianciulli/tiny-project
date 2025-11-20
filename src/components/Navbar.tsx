import { Link } from 'react-router-dom';

interface NavbarProps {
  darkMode: boolean;
  setDarkMode: (value: boolean) => void;
}

function Navbar({ darkMode, setDarkMode }: NavbarProps) {
  return (
    <nav>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h1>Jarred Cianciulli - Tiny Project</h1>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/projects">Projects</Link></li>
            <li><Link to="/guides">Guides</Link></li>
            <li><Link to="/about">About</Link></li>
          </ul>
        </div>
        <button onClick={() => setDarkMode(!darkMode)} style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer', textDecoration: 'underline', color: 'inherit', fontFamily: 'inherit', fontSize: 'inherit' }}>
          {darkMode ? 'light mode' : 'dark mode'}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;


