import { useEffect, useState } from 'react';
import api from '../../services/api';
import './Dashboard.css';


export default function Dashboard(){
const [stats, setStats] = useState({ employees: 0, teams: 0 });
const [loading, setLoading] = useState(true);


useEffect(()=>{
async function load(){
try{
const [eRes, tRes] = await Promise.all([api.get('/employees'), api.get('/teams')]);
setStats({ employees: eRes.data.length, teams: tRes.data.length });
}catch(err){ console.warn('Failed to load stats', err); }
setLoading(false);
}
load();
},[]);


return (
<div className="container">
<div className="card fade-in">
<h2>Dashboard</h2>
<p className="label">Overview of your organisation</p>


<div className="grid grid-3" style={{marginTop:18}}>
<div className="card" style={{textAlign:'center'}}>
<h3>{loading? '...' : stats.employees}</h3>
<div className="label">Employees</div>
</div>
<div className="card" style={{textAlign:'center'}}>
<h3>{loading? '...' : stats.teams}</h3>
<div className="label">Teams</div>
</div>
<div className="card" style={{textAlign:'center'}}>
<h3>Logs</h3>
<div className="label">Audit trail (coming)</div>
</div>
</div>
</div>
</div>
);
}