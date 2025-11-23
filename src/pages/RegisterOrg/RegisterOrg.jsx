import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import './RegisterOrg.css';


export default function RegisterOrg(){
const [orgName,setOrgName] = useState('');
const [adminName,setAdminName] = useState('');
const [email,setEmail] = useState('');
const [password,setPassword] = useState('');
const [error,setError] = useState('');
const nav = useNavigate();


const handleRegister = async (e)=>{
e.preventDefault(); setError('');
try{
const res = await api.post('/auth/register',{ orgName, adminName, email, password });
localStorage.setItem('token', res.data.token);
nav('/dashboard');
}catch(err){ setError(err?.response?.data?.message || 'Registration failed'); }
}


return (
<div className="container">
<div style={{maxWidth:680, margin:'24px auto'}}>
<div className="card fade-in" style={{padding:24}}>
<h2>Create organisation</h2>
<p className="label">Start by creating your organisation and admin account</p>
<form onSubmit={handleRegister} style={{marginTop:12}}>
<div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}}>
<div>
<div className="label">Organisation name</div>
<input className="input" value={orgName} onChange={(e)=>setOrgName(e.target.value)} placeholder="ACME Coaching" />
</div>
<div>
<div className="label">Admin name</div>
<input className="input" value={adminName} onChange={(e)=>setAdminName(e.target.value)} placeholder="Jane Doe" />
</div>
</div>
<div style={{marginTop:12}}>
<div className="label">Email</div>
<input className="input" value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="admin@acme.com" />
</div>
<div style={{marginTop:12}}>
<div className="label">Password</div>
<input type="password" className="input" value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="secure password" />
</div>
{error && <div style={{color:'#ffb4b4',marginTop:10}}>{error}</div>}
<div style={{marginTop:16}}>
<button className="btn btn-primary">Create organisation</button>
</div>
</form>
</div>
</div>
</div>
);
}