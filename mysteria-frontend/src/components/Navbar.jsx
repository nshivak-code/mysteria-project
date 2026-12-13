import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav
      style={{
        padding: "15px",
        display: "flex",
        gap: "20px",
        borderBottom: "1px solid #333",
      }}
    >
      <Link to="/">Home</Link>

      <Link to="/discoveries">
        Discoveries
      </Link>

      <Link to="/admin/create">
  Admin
</Link>
    </nav>
  );
}

export default Navbar;