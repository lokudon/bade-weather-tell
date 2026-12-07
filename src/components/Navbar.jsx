import { NavLink } from "react-router-dom";
export default function Navbar({ darkMode, onToggleTheme }) {
  return (
    <header className="navbar">
      <div className="nav-brand">Bade Weather Tell</div>
      <nav className="nav-links">
        <NavLink to="/" end className={({ isActive }) => (isActive ? "active" : "")}>Home</NavLink>
        <NavLink to="/about" className={({ isActive }) => (isActive ? "active" : "")}>About</NavLink>
        <NavLink to="/contact" className={({ isActive }) => (isActive ? "active" : "")}>Contact</NavLink>
      </nav>
      <button type="button" className="theme-btn" onClick={onToggleTheme}>{darkMode ? "Light Mode" : "Dark Mode"}</button>
    </header>
  );
}
