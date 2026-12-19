import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext.jsx';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar navbar-expand navbar-dark bg-dark">
      <div className="container" style={{ maxWidth: 800 }}>
        <Link className="navbar-brand" to="/">Blog Personnel</Link>
        <div className="navbar-nav ms-auto align-items-center">
          {user ? (
            <>
              <Link className="nav-link" to="/">Tableau de bord</Link>
              <Link className="nav-link" to="/friends">Amis</Link>
              <span className="nav-link text-secondary">@{user.username}</span>
              <button className="btn btn-outline-light btn-sm" onClick={handleLogout}>
                Déconnexion
              </button>
            </>
          ) : (
            <>
              <Link className="nav-link" to="/login">Connexion</Link>
              <Link className="nav-link" to="/register">Inscription</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
