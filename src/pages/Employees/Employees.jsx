import { useEffect, useState } from 'react';
import api from '../../services/api';
import EmployeeForm from '../../components/EmployeeForm/EmployeeForm';
import './Employees.css';


export default function Employees(){
const [employees, setEmployees] = useState([]);
const [loading,setLoading] = useState(true);
const [editing,setEditing] = useState(null);


const load = async ()=>{
setLoading(true);
try{ const res = await api.get('/employees'); setEmployees(res.data); }catch(err){ console.warn(err); }
setLoading(false);
};


useEffect(()=>{ load(); },[]);
return (
<div className="container">
<div style={{display:'flex',justifyContent:'space-between',alignItems:'center',gap:12}}>
<h2>Employees</h2>
<button className="btn btn-primary" onClick={()=>setEditing({})}>+ Add</button>
</div>


<div style={{marginTop:12}}>
{loading ? <div className="card">Loading...</div> : (
<div className="grid grid-3">
{employees.length === 0 && <div className="empty-state card">No employees yet</div>}
{employees.map(emp => (
<div key={emp.id} className="card">
<div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
<div>
<div style={{fontWeight:700}}>{emp.first_name} {emp.last_name}</div>
<div className="label">{emp.email}</div>
</div>
<div style={{display:'flex',flexDirection:'column',gap:8}}>
<button className="btn btn-ghost" onClick={()=>setEditing(emp)}>Edit</button>
<button className="btn btn-ghost" onClick={async ()=>{ if(!confirm('Delete?')) return; await api.delete(`/employees/${emp.id}`); load(); }}>Delete</button>
</div>
</div>
<div style={{marginTop:12}}>
<div className="label">Teams: {emp.Teams?.length || 0}</div>
</div>
</div>
))}
</div>
)}
</div>


{editing !== null && <EmployeeForm initial={editing} onClose={()=>{ setEditing(null); load(); }} />}
</div>
);
}