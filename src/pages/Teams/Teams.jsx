import { useEffect, useState } from 'react';
import api from '../../services/api';
import TeamForm from '../../components/TeamForm/TeamForm';


export default function Teams(){
const [teams,setTeams]=useState([]);
const [loading,setLoading]=useState(true);
const [editing,setEditing]=useState(null);


const load = async ()=>{
setLoading(true);
try{ const res = await api.get('/teams'); setTeams(res.data); }catch(err){ console.warn(err); }
setLoading(false);
}


useEffect(()=>{
     load(); 
    },[]);


return (
<div className="container">
<div style={{display:'flex',justifyContent:'space-between',alignItems:'center',gap:12}}>
<h2>Teams</h2>
<button className="btn btn-primary" onClick={()=>setEditing({})}>+ Create Team</button>
</div>


<div style={{marginTop:12}}>
{loading ? <div className="card">Loading...</div> : (
<div className="grid grid-3">
{teams.length === 0 && <div className="empty-state card">No teams yet</div>}
{teams.map(t => (
<div key={t.id} className="card">
<div style={{display:'flex',justifyContent:'space-between'}}>
<div>
<div style={{fontWeight:700}}>{t.name}</div>
<div className="label">{t.description}</div>
</div>
<div style={{display:'flex',flexDirection:'column',gap:8}}>
<button className="btn btn-ghost" onClick={()=>setEditing(t)}>Edit</button>
<button className="btn btn-ghost" onClick={async ()=>{ if(!confirm('Delete team?')) return; await api.delete(`/teams/${t.id}`); load(); }}>Delete</button>
</div>
</div>
<div style={{marginTop:12}}>
<div className="label">Members: {t.Employees?.length || 0}</div>
</div>
</div>
))}
</div>
)}
</div>


{editing !== null && <TeamForm initial={editing} onClose={()=>{ setEditing(null); load(); }} />}
</div>)
}