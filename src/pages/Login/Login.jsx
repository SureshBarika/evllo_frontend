import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import './Login.css';


export default function Login(){
const [email,setEmail] = useState('');
const [password,setPassword] = useState('');
const [loading,setLoading] = useState(false);
const [error,setError] = useState('');
const nav = useNavigate();


const handleLogin = async (e)=>{
e.preventDefault();
setLoading(true); setError('');
try{
const res = await api.post('/auth/login',{ email, password });
localStorage.setItem('token', res.data.token);
nav('/dashboard');
}catch(err){
setError(err?.response?.data?.message || 'Login failed');
}finally{setLoading(false)}
}


return (
<div className="container">
<div className="grid grid-2" style={{alignItems:'center',minHeight:'72vh'}}>
<div className="card fade-in" style={{padding:28}}>
<h2>Welcome back</h2>
<p className="label">Sign in to continue to Evallo HRMS</p>
<form onSubmit={handleLogin} style={{marginTop:12}}>
<div style={{marginBottom:12}}>
<div className="label">Email</div>
<input className="input" value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="you@company.com" />
</div>
<div style={{marginBottom:16}}>
<div className="label">Password</div>
<input type="password" className="input" value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="••••••" />
</div>
{error && <div style={{color:'#ffb4b4',marginBottom:12}}>{error}</div>}
<div style={{display:'flex',gap:12}}>
<button className="btn btn-primary" disabled={loading}>{loading? 'Signing...' : 'Sign in'}</button>
<button type="button" className="btn btn-ghost" onClick={()=>window.location.href='/register'}>Create org</button>
</div>
</form>
</div>


<div className="card fade-in" style={{padding:28, textAlign:'center'}}>
<h3 style={{color:'var(--accent)'}}>Evallo — HR made smooth</h3>
<p className="label">Manage employees, teams and audit logs — simple, secure, delightful UI.</p>
<div style={{height:220,display:'flex',alignItems:'center',justifyContent:'center'}}>
<svg width="180" height="120" viewBox="0 0 180 120" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect x="4" y="10" width="172" height="100" rx="12" stroke="rgba(94,234,212,0.18)" strokeWidth="2"/>
<circle cx="42" cy="48" r="8" fill="rgba(94,234,212,0.14)"/>
<rect x="60" y="36" width="90" height="10" rx="5" fill="rgba(255,255,255,0.03)"/>
<rect x="60" y="56" width="52" height="10" rx="5" fill="rgba(255,255,255,0.03)"/>
</svg>
</div>
</div>
</div>
</div>
);
}