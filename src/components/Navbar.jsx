import "./Navbar.css";
import logo from "../assets/logo.png";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="container navbar-container">

        {/* LEFT */}
        <div className="nav-left">
          <img src={logo} alt="logo" />
          <span>StartPro</span>
        </div>

        {/* CENTER */}
        <ul className="nav-links">
          <li>Home</li>
          <li>About</li>
          <li>Services</li>
          <li>Pricing</li>
        </ul>

        {/* RIGHT */}
        <div className="nav-actions">
          <button className="login-btn">Login</button>
          <button className="signup-btn">Sign Up</button>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;