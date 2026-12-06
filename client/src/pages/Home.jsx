import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Home() {
  const { user } = useAuth();
  return <section className="hero-page">
    <div className="hero">
      <div className="hero-copy">
        <span className="eyebrow">COMPETITION STARTS HERE</span>
        <h1>Compete. Register.<br /><span>Win.</span></h1>
        <p>Discover gaming tournaments, create your own competition, and manage registrations from one place.</p>
        <div className="hero-actions"><Link to="/tournaments" className="btn btn-primary btn-large">Browse Tournaments</Link>{!user && <Link to="/register" className="btn btn-secondary btn-large">Create an Account</Link>}</div>
      </div>
      <div className="hero-card"><div className="trophy">🏆</div><h3>TOURNAMENT HUB</h3><p>One platform for players and organizers.</p><div className="mini-stats"><span><strong>CRUD</strong><small>Full management</small></span><span><strong>API</strong><small>REST services</small></span><span><strong>AUTH</strong><small>Role based</small></span></div></div>
    </div>
    <div className="feature-grid"><div className="feature"><b>01</b><h3>Find tournaments</h3><p>Browse upcoming events with game, date, location, capacity and prize information.</p></div><div className="feature"><b>02</b><h3>Register instantly</h3><p>Authenticated players can register, view their registrations and cancel when needed.</p></div><div className="feature"><b>03</b><h3>Manage events</h3><p>Organizers can create, update and delete their tournaments through the React interface.</p></div></div>
  </section>;
}
