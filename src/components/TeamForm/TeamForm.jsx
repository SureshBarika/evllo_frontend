import { useState } from 'react';
import api from '../../services/api';
import './TeamForm.css';


export default function TeamForm({ initial = null, onClose }){
const [name,setName] = useState(initial?.name || '');
const [description,setDescription] = useState(initial?.description || '');


const save = async ()=>{
const payload = { name, description };
if(initial?.id) await api.put(`/teams/${initial.id}`, payload);
else await api.post('/teams', payload);
onClose();
}


return (
<div className="overlay">
<div className="modal card">
<div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
<h3>{initial?.id ? 'Edit Team' : 'Create Team'}</h3>
<button className="btn btn-ghost" onClick={onClose}>Close</button>
</div>


<div style={{marginTop:12}}>
<div className="label">Team name</div>
<input className="input" value={name} onChange={(e)=>setName(e.target.value)} />
</div>
<div style={{marginTop:12}}>
<div className="label">Description</div>
<textarea className="input" rows={3} value={description} onChange={(e)=>setDescription(e.target.value)} />
</div>


<div style={{marginTop:16,display:'flex',gap:8}}>
<button className="btn btn-primary" onClick={save}>Save</button>
<button className="btn btn-ghost" onClick={onClose}>Cancel</button>
</div>
</div>
</div>
);
}