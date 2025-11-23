import { Routes, Route, Navigate } from 'react-router-dom';
import Login from '../pages/Login/Login';
import RegisterOrg from '../pages/RegisterOrg/RegisterOrg';
import Dashboard from '../pages/Dashboard/Dashboard';
import Employees from '../pages/Employees/Employees';
import Teams from '../pages/Teams/Teams';
import Navbar from '../components/Navbar/Navbar';


function PrivateRoute({ children }) {
const token = localStorage.getItem('token');
return token ? children : <Navigate to="/" replace />;
}


export default function AppRouter() {
return (
<div className="app-shell">
<Navbar />
<main className="app-main">
<Routes>
<Route path="/" element={<Login />} />
<Route path="/register" element={<RegisterOrg />} />
<Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
<Route path="/employees" element={<PrivateRoute><Employees /></PrivateRoute>} />
<Route path="/teams" element={<PrivateRoute><Teams /></PrivateRoute>} />
<Route path="*" element={<Navigate to="/" replace />} />
</Routes>
</main>
</div>
);
}