import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
export default function Register() {
  const [form, setForm] = useState({ name:'', email:'', password:'' }); 
  const [error, setError] = useState(''); const { register } = useAuth(); const navigate = useNavigate();
  async function submit(e) { e.preventDefault(); setError(''); try { await register(form.name, form.email, form.password); navigate('/tournaments'); } catch (err) { setError(err.message); } }
  return <div className="auth-page"><div className="auth-card"><span className="eyebrow">TOURNAMENT HUB</span><h1>Create account</h1><p>Join tournaments and start competing.</p><form onSubmit={submit}>{error && <div className="alert error">{error}</div>}<label>Full name<input required value={form.name} onChange={e => setForm({...form,name:e.target.value})} /></label><label>Email<input type="email" required value={form.email} onChange={e => setForm({...form,email:e.target.value})} /></label><label>Password<input type="password" minLength="6" required value={form.password} onChange={e => setForm({...form,password:e.target.value})} /></label><button className="btn btn-primary full">Create account</button></form><p className="form-footer">Already registered? <Link to="/login">Sign in</Link></p></div></div>;
}
