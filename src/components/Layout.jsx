import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

// Change these two to rename the blog.
const SITE_NAME = "Field Notes";
const SITE_TAGLINE = "Notes, essays, and work in progress.";

export default function Layout({ children }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <div className="site">
      <header className="site-header">
        <div className="container site-header__inner">
          <div>
            <Link to="/" className="wordmark">
              {SITE_NAME}
            </Link>
            <p className="tagline">{SITE_TAGLINE}</p>
          </div>

          <nav className="nav">
            {user ? (
              <>
                <Link to="/new" className="btn btn--primary">
                  Write
                </Link>
                <span className="nav__user">{user.username}</span>
                <button type="button" className="nav__link" onClick={handleLogout}>
                  Log out
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="nav__link">
                  Log in
                </Link>
                <Link to="/register" className="btn btn--primary">
                  Sign up
                </Link>
              </>
            )}
          </nav>
        </div>
      </header>

      <main className="container site-main">{children}</main>

      <footer className="site-footer">
        <div className="container">
          <span>
            © {new Date().getFullYear()} {SITE_NAME}
          </span>
          <span>React frontend · Django REST API</span>
        </div>
      </footer>
    </div>
  );
}
