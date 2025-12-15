import { useEffect, useState } from "react";
import { getEmployees } from "../api/employeeService";
import EmployeeTable from "../components/EmployeeTable";
import EmployeeForm from "../components/EmployeeForm";
import { useAuth } from "../auth/AuthContext";
import { getProblemDetailsMessage } from "../utils/errors";
import Badge from "../components/Badge";

export default function Employees(){
  const { logout } = useAuth();
  const [employees,setEmployees]=useState([]);
  const [loading,setLoading]=useState(true);
  const [error,setError]=useState(null);

  async function load(){
    setLoading(true); setError(null);
    try{ const list = await getEmployees(); setEmployees(Array.isArray(list)?list:[]); }
    catch(e){ setError(getProblemDetailsMessage(e)); }
    finally{ setLoading(false); }
  }

  useEffect(()=>{ load(); }, []);

  return (
    <div className="container">
      <div className="header">
        <div className="brand"><h1>Employees</h1><span>Dashboard</span></div>
        <div className="row">
          <Badge variant="accent">{import.meta.env.VITE_API_BASE_URL || "API (env não setada)"}</Badge>
          <button className="btn" onClick={load} disabled={loading}>Recarregar</button>
          <button className="btn danger" onClick={logout}>Sair</button>
        </div>
      </div>

      {error && <div className="alert danger" style={{ marginBottom:14 }}>{error}</div>}

      <div className="grid">
        <EmployeeForm employees={employees} onCreated={load} />
        <EmployeeTable employees={employees} loading={loading} />
      </div>
    </div>
  );
}
