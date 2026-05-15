import { NavLink, Link } from 'react-router-dom';
import { Ticket } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';

export default function Header() {
  const { user, logout } = useAuth();

  return (
    <header className="header">
      <Link to="/" className="logo"><Ticket size={18} /> Афиша</Link>
      <nav>
        <NavLink to="/">Главная</NavLink>
        <NavLink to="/catalog">Каталог</NavLink>
        <NavLink to="/news">Новости</NavLink>
      </nav>
      <div className="auth-box">
        {user ? (
          <>
            <span>{user.name}</span>
            <button onClick={logout} className="small-btn">Выйти</button>
          </>
        ) : (
          <>
            <Link to="/login" className="small-btn">Войти</Link>
            <Link to="/register" className="small-btn secondary-btn">Регистрация</Link>
          </>
        )}
      </div>
    </header>
  );
}
