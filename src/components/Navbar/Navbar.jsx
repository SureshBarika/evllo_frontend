import { Link, useNavigate } from 'react-router-dom';
import './Navbar.css';


export default function Navbar(){
const navigate = useNavigate();
const logout = ()=>{ localStorage.removeItem('token'); navigate('/'); };
return (
<header className="nav card">
<div className="nav-left">
<Link to="/dashboard" className="brand">EV<span>▲</span>LLO</Link>
</div>
<nav className="nav-links">
<Link to="/employees">Employees</Link>
<Link to="/teams">Teams</Link>
<button className="btn btn-ghost" onClick={()=>navigate('/dashboard')}>Dashboard</button>
<button className="btn btn-ghost" onClick={logout}>Logout</button>
</nav>
</header>
);
}