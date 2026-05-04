import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{
      display: "flex",
      justifyContent: "space-between",
      padding: "15px",
      borderBottom: "2px solid cyan",
      boxShadow: "0 0 10px cyan"
    }}>
      
      <h2 style={{ color: "cyan" }}>Fitness Tracker</h2>

      <div>
        <Link to="/" style={{ margin: "10px", color: "cyan" }}>Home</Link>
        <Link to="/dashboard" style={{ margin: "10px", color: "cyan" }}>Dashboard</Link>
      </div>

    </nav>
  );
}

export default Navbar;