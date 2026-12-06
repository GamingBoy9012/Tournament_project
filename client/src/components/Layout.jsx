import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const link = ({ isActive }) => `nav-link ${isActive ? 'active' : ''}`;
  return <div className="app-shell">
    <header className="navbar">
      <NavLink to="/" className="brand"><span className="brand-mark">TH</span><span>Tournament Hub</span></NavLink>
      <nav className="nav-menu">
        <NavLink to="/tournaments" end className={link}>Tournaments</NavLink>
        {user && <NavLink to="/registrations" className={link}>My Registrations</NavLink>}
        {(user?.role === 'organizer' || user?.role === 'admin') && <NavLink to="/tournaments/new" className={link}>Create Tournament</NavLink>}
        {user?.role === 'admin' && <NavLink to="/users" className={link}>Users</NavLink>}
      </nav>
      <div className="nav-actions">
        {user ? <><span className="user-pill">{user.name} · {user.role}</span><button className="btn btn-ghost" onClick={() => { logout(); navigate('/'); }}>Sign out</button></> : <><NavLink to="/login" className="btn btn-ghost">Sign in</NavLink><NavLink to="/register" className="btn btn-primary">Register</NavLink></>}
      </div>
    </header>
    <main><Outlet /></main>
    <footer className="footer">Tournament Hub · MERN Web Application</footer>
  </div>;
}
