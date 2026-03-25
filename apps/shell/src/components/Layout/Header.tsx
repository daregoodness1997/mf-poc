import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './Header.css';

export default function Header() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/login');
  }

  return (
    <header className="header">
      <div className="header__left">
        <span className="header__greeting">
          Welcome, <strong>{user?.name ?? 'Guest'}</strong>
        </span>
        <span className="header__role">{user?.role}</span>
      </div>
      <div className="header__right">
        <button className="header__logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </header>
  );
}
