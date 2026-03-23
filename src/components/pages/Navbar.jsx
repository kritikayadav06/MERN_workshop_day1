import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <div style={{
      backgroundColor: "#333",
      padding: "10px",
      display: "flex",
      gap: "20px"
    }}>
      <Link to="/" style={{ color: "white" }}>Home</Link>
      <Link to="/about" style={{ color: "white" }}>About</Link>
    </div>
  );
}