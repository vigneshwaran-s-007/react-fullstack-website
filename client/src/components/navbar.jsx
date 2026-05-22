import { Link } from "react-router-dom";

function Navbar() {

  return (
    <nav style={{
      display: "flex",
      gap: "20px",
      padding: "20px",
      background: "black",
      color: "white"
    }}>

      <Link to="/">Home</Link>

      <Link to="/about">About</Link>

      <Link to="/contact">Contact</Link>

      <Link to="/login">Login</Link>

      <Link to="/register">Register</Link>

    </nav>
  );
}

export default Navbar;