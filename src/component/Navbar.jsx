import { Link, useLocation } from "react-router-dom"
import "./Navbar.css"

const Navbar = () => {
  const location = useLocation();
  const isLoggedIn = location.pathname === "/Home";

  return (
    <nav className="navbar">
      {/* Logo */}
      <div className="nav-logo">
        <h2>LERVIN</h2>
      </div>

      {/* Search Bar */}
      <div className="nav-search">
        <input type="text" placeholder="Search products..." />
        <button>Search</button>
      </div>

      {/* Links / Avatar */}
      <ul className="nav-links">
        <li><Link to="/Home">Home</Link></li>
        <li><Link to="/Products">Products</Link></li>
        <li><Link to="/About">About</Link></li>
        <li><Link to="/Contact">Contact</Link></li>
        <li><Link to="/SignUp">Sign Up</Link></li>

        {!isLoggedIn ? (
          <li><Link to="/">Login</Link></li>
        ) : (
          <li>
            <img
              src="https://i.pravatar.cc/40"
              alt="profile"
              className="nav-avatar"
            />
          </li>
        )}
      </ul>
    </nav>
  )
}

export default Navbar
