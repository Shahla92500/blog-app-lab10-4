import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { isAuthenticated, logout } = useAuth();

  return (
    <nav>
      <div>
        <Link to="/">Home</Link>
        {" | "}
        <Link to="/blog">Blog</Link>
        {isAuthenticated && (
          <>
            {" | "}
            <Link to="/admin">Admin</Link>
          </>
        )}
      </div>

      <div>
        {isAuthenticated ? (
          <button onClick={logout}>Logout</button>
        ) : (
          <Link to="/login">Login</Link>
        )}
      </div>
    </nav>
  );
}

export default Navbar;