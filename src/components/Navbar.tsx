import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">
           Student System
        </Link>

        <div>
          <Link to="/" className="btn btn-light me-2">
            Home
          </Link>
          <Link to="/create" className="btn btn-warning">
            + Add Student
          </Link>
        </div>
      </div>
    </nav>
  );
}