import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar">
      <h2>Movie Explorer</h2>

      <div>
        <Link to="/">Home</Link>

        <Link to="/favorites">
          Favorites
        </Link>
      </div>
    </nav>
  );
}