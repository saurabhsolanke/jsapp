import Link from 'next/link';
import ThemeToggle from './ThemeToggle';

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-brand"></div>
      <ul className="navbar-nav">
        <li className="nav-item">
          <Link href="/" className="nav-link">Home</Link>
        </li>
        <li className="nav-item">
          <Link href="/about" className="nav-link">About</Link>
        </li>
        <li className="nav-item">
          <ThemeToggle />
        </li>
      </ul>
    </nav>
  );
}

