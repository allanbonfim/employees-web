import { useState } from "react";
import { useAuth } from "../auth/AuthContext";
import Badge from "../components/Badge";
export default function Login(){
  const { login, busy, error } = useAuth();
  const [email,setEmail]=useState("director@company.com");
  const [password,setPassword]=useState("ChangeMe123!");
  async function handleSubmit(e){ e.preventDefault(); await login(email,password); }
  return (
    <div className="container">
      <div className="header">
        <div className="brand"><h1>Employees</h1><span>Login</span></div>
        {busy ? <Badge variant="accent">Autenticando...</Badge> : <Badge variant="ok">JWT</Badge>}
      </div>
      <div className="card pad" style={{ maxWidth:520, margin:"0 auto" }}>
        {error && <div className="alert danger" style={{ marginBottom:12 }}>{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="field">
            <label className="label">Email</label>
            <input className="input" value={email} onChange={e=>setEmail(e.target.value)} />
          </div>
          <div className="field">
            <label className="label">Password</label>
            <input className="input" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
          </div>
          <div className="row" style={{ justifyContent:"space-between", marginTop:8 }}>
            <div className="footerHint">Seed: director@company.com / ChangeMe123!</div>
            <button className="btn primary" disabled={busy} type="submit">Entrar</button>
          </div>
        </form>
      </div>
    </div>
  );
}
