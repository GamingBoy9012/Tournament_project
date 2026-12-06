import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' }); const [error, setError] = useState('');
  const { login } = useAuth(); const navigate = useNavigate(); const location = useLocation();
  async function submit(e) { e.preventDefault(); setError(''); try { await login(form.email, form.password); navigate(location.state?.from || '/tournaments'); } catch (err) { setError(err.message); } }
  return <AuthCard title="Welcome back" subtitle="Sign in to manage your tournaments and registrations."><form onSubmit={submit}>{error && <div className="alert error">{error}</div>}<label>Email<input type="email" required value={form.email} onChange={e => setForm({...form,email:e.target.value})} /></label><label>Password<input type="password" required value={form.password} onChange={e => setForm({...form,password:e.target.value})} /></label><button className="btn btn-primary full">Sign in</button></form><p className="form-footer">Don't have an account? <Link to="/register">Register</Link></p></AuthCard>;
}
function AuthCard({ title, subtitle, children }) { return <div className="auth-page"><div className="auth-card"><span className="eyebrow">TOURNAMENT HUB</span><h1>{title}</h1><p>{subtitle}</p>{children}</div></div>; }
