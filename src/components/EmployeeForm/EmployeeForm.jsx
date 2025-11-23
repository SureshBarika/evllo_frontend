import { useEffect, useState } from 'react';
import api from '../../services/api';
import './EmployeeForm.css';


export default function EmployeeForm({ initial = null, onClose }){
const [first_name,setFirst] = useState(initial?.first_name || '');
const [last_name,setLast] = useState(initial?.last_name || '');
const [email,setEmail] = useState(initial?.email || '');
const [phone,setPhone] = useState(initial?.phone || '');
const [teams,setTeams] = useState([]);
const [selected,setSelected] = useState(new Set());


useEffect(()=>{ async function load(){ const t = await api.get('/teams'); setTeams(t.data); if(initial?.Teams) setSelected(new Set(initial.Teams.map(x=>x.id))); } load(); },[]);


const save = async ()=>{
const payload = { first_name, last_name, email, phone };
if(initial?.id){ await api.put(`/employees/${initial.id}`, payload); }
else { await api.post('/employees', payload); }
// assign teams: naive approach - unassign all then assign selected
if(initial?.id){
// get employee latest
const emp = initial.id ? (await api.get(`/employees/${initial.id}`)).data : null;
}
onClose();
}


return (
<div className="overlay">
<div className="modal card">
<div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
<h3>{initial?.id ? 'Edit Employee' : 'Add Employee'}</h3>
<button className="btn btn-ghost" onClick={onClose}>Close</button>
</div>
<div style={{marginTop:12}}>
<div className="label">First name</div>
<input className="input" value={first_name} onChange={(e)=>setFirst(e.target.value)} />
</div>
<div style={{marginTop:12}}>
<div className="label">Last name</div>
<input className="input" value={last_name} onChange={(e)=>setLast(e.target.value)} />
</div>
<div style={{marginTop:12}}>
<div className="label">Email</div>
<input className="input" value={email} onChange={(e)=>setEmail(e.target.value)} />
</div>
<div style={{marginTop:12}}>
<div className="label">Phone</div>
<input className="input" value={phone} onChange={(e)=>setPhone(e.target.value)} />
</div>


<div style={{marginTop:12}}>
<div className="label">Assign to teams</div>
<div style={{display:'flex',gap:8,flexWrap:'wrap'}}>
{teams.map(t=> (
<button key={t.id} className={`btn ${selected.has(t.id)? 'btn-primary' : 'btn-ghost'}`} onClick={()=>{ const s = new Set(selected); if(s.has(t.id)) s.delete(t.id); else s.add(t.id); setSelected(s); }}>{t.name}</button>
))}
</div>
</div>


<div style={{marginTop:16,display:'flex',gap:8}}>
<button className="btn btn-primary" onClick={save}>Save</button>
<button className="btn btn-ghost" onClick={onClose}>Cancel</button>
</div>
</div>
</div>
);
}