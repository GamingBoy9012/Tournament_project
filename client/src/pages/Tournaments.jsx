import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api';
import { useAuth } from '../context/AuthContext';
export default function Tournaments() {
  const [items,setItems]=useState([]); const [error,setError]=useState(''); const { user }=useAuth();
  async function load(){try{setItems(await api('/tournaments'));}catch(e){setError(e.message)}}
  useEffect(()=>{load()},[]);
  async function register(id){try{await api(`/registrations/${id}`,{method:'POST'});load();alert('Registration successful.');}catch(e){alert(e.message)}}
  async function remove(id){if(!confirm('Delete this tournament?'))return;try{await api(`/tournaments/${id}`,{method:'DELETE'});load()}catch(e){alert(e.message)}}
  return <section className="page"><div className="page-heading"><div><span className="eyebrow">COMPETITIONS</span><h1>All Tournaments</h1><p>Find your next competition.</p></div>{(user?.role==='organizer'||user?.role==='admin')&&<Link className="btn btn-primary" to="/tournaments/new">+ Create Tournament</Link>}</div>{error&&<div className="alert error">{error}</div>}<div className="tournament-grid">{items.length?items.map(t=><article className="tournament-card" key={t._id}><div className="card-top"><span className={`status ${t.status}`}>{t.status}</span><span>{new Date(t.date).toLocaleDateString()}</span></div><h2>{t.name}</h2><div className="game">{t.game}</div><p>{t.description}</p><div className="meta"><span>📍 {t.location}</span><span>👥 {t.registeredPlayers}/{t.maxPlayers}</span><span>🏆 {t.prize}</span></div><div className="card-actions"><Link className="btn btn-secondary" to={`/tournaments/${t._id}`}>Details</Link>{user&&t.status!=='completed'&&<button className="btn btn-secondary" onClick={()=>register(t._id)}>Register</button>}{(user?.role==='admin'||user?.id===t.organizer?._id)&&<><Link className="btn btn-secondary" to={`/tournaments/${t._id}/edit`}>Edit</Link><button className="btn btn-secondary" onClick={()=>remove(t._id)}>Delete</button></>}</div></article>):<div className="empty"><h2>No tournaments yet</h2><p>Create the first tournament to get started.</p></div>}</div></section>;
}
