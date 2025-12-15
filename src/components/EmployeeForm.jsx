import { useEffect, useMemo, useState } from "react";
import { createEmployee } from "../api/employeeService";
import { EmployeeRole } from "../utils/roles";
import { getProblemDetailsMessage } from "../utils/errors";
import Badge from "./Badge";

function onlyDigits(v){ return (v||"").replace(/\D/g,""); }
function toIsoUtcFromDateInput(dateStr){ if(!dateStr) return null; return `${dateStr}T00:00:00Z`; }

export default function EmployeeForm({ employees, onCreated }) {
  const [firstName,setFirstName]=useState("");
  const [lastName,setLastName]=useState("");
  const [email,setEmail]=useState("");
  const [documentNumber,setDocumentNumber]=useState("");
  const [birthDate,setBirthDate]=useState("1990-01-01");
  const [role,setRole]=useState(EmployeeRole.Employee);
  const [managerId,setManagerId]=useState("");
  const [phones,setPhones]=useState([{ number:"" }]);
  const [password,setPassword]=useState("Temp123!");
  const [confirm,setConfirm]=useState("Temp123!");
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState(null);
  const [ok,setOk]=useState(null);

  const managers = useMemo(() => employees ?? [], [employees]);

  useEffect(()=>{ setOk(null); }, [firstName,lastName,email,documentNumber,birthDate,role,managerId,phones,password,confirm]);

  function addPhone(){ setPhones(p=>[...p,{number:""}]); }
  function removePhone(idx){ setPhones(p=>p.filter((_,i)=>i!==idx)); }
  function setPhone(idx,val){ setPhones(p=>p.map((x,i)=> i===idx?({...x,number:val}):x)); }

  function validate(){
    if(!firstName.trim()) return "Informe o First Name.";
    if(!lastName.trim()) return "Informe o Last Name.";
    if(!email.trim()) return "Informe o Email.";
    if(!documentNumber.trim()) return "Informe o Document Number.";
    if(!birthDate) return "Informe a data de nascimento.";
    if(!phones.some(p=>onlyDigits(p.number).length>=8)) return "Informe ao menos 1 telefone válido (mín. 8 dígitos).";
    if(!password || password.length<6) return "Senha deve ter ao menos 6 caracteres.";
    if(password!==confirm) return "Confirmação de senha não confere.";
    return null;
  }

  async function submit(e){
    e.preventDefault();
    setError(null);
    const msg = validate();
    if(msg){ setError(msg); return; }

    const payload = {
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: email.trim(),
      documentNumber: onlyDigits(documentNumber),
      birthDate: toIsoUtcFromDateInput(birthDate),
      role: Number(role),
      managerId: managerId ? managerId : null,
      phones: phones.map(p=>({ number: onlyDigits(p.number) })).filter(p=>p.number.length>0),
      password
    };

    setBusy(true);
    try{
      await createEmployee(payload);
      setOk("Funcionário criado com sucesso.");
      setFirstName(""); setLastName(""); setEmail(""); setDocumentNumber("");
      setBirthDate("1990-01-01"); setRole(EmployeeRole.Employee); setManagerId("");
      setPhones([{ number:"" }]); setPassword("Temp123!"); setConfirm("Temp123!");
      onCreated?.();
    } catch(err){
      setError(getProblemDetailsMessage(err));
    } finally { setBusy(false); }
  }

  return (
    <div className="card pad">
      <div className="row" style={{ justifyContent:"space-between" }}>
        <div>
          <h2 style={{ margin:0, fontSize:16 }}>Criar funcionário</h2>
          <div className="footerHint">Preencha todos os campos exigidos pela API</div>
        </div>
        {busy ? <Badge variant="accent">Salvando...</Badge> : <Badge variant="ok">POST /employees</Badge>}
      </div>

      <hr className="hr" />

      {error && <div className="alert danger" style={{ marginBottom:12 }}>{error}</div>}
      {ok && <div className="alert ok" style={{ marginBottom:12 }}>{ok}</div>}

      <form onSubmit={submit}>
        <div className="field">
          <label className="label">First Name</label>
          <input className="input" value={firstName} onChange={e=>setFirstName(e.target.value)} placeholder="Ex.: Allan" />
        </div>

        <div className="field">
          <label className="label">Last Name</label>
          <input className="input" value={lastName} onChange={e=>setLastName(e.target.value)} placeholder="Ex.: Bonfim" />
        </div>

        <div className="field">
          <label className="label">Email</label>
          <input className="input" value={email} onChange={e=>setEmail(e.target.value)} placeholder="nome@company.com" />
        </div>

        <div className="field">
          <label className="label">Document Number (somente dígitos)</label>
          <input className="input" value={documentNumber} onChange={e=>setDocumentNumber(e.target.value)} placeholder="CPF/Documento" />
        </div>

        <div className="row">
          <div className="field" style={{ flex:1 }}>
            <label className="label">Birth Date</label>
            <input className="input" type="date" value={birthDate} onChange={e=>setBirthDate(e.target.value)} />
          </div>
          <div className="field" style={{ flex:1 }}>
            <label className="label">Role</label>
            <select className="input" value={role} onChange={e=>setRole(e.target.value)}>
              <option value={EmployeeRole.Employee}>Employee</option>
              <option value={EmployeeRole.Leader}>Leader</option>
              <option value={EmployeeRole.Director}>Director</option>
            </select>
          </div>
        </div>

        <div className="field">
          <label className="label">Manager (opcional)</label>
          <select className="input" value={managerId} onChange={e=>setManagerId(e.target.value)}>
            <option value="">(sem manager)</option>
            {managers.map(m => (
              <option key={m.id} value={m.id}>
                {m.firstName} {m.lastName} — {m.email}
              </option>
            ))}
          </select>
        </div>

        <hr className="hr" />

        <div className="row" style={{ justifyContent:"space-between" }}>
          <div style={{ fontWeight:700 }}>Telefones</div>
          <button type="button" className="btn small" onClick={addPhone}>+ Adicionar</button>
        </div>

        <div style={{ display:"flex", flexDirection:"column", gap:10, marginTop:10 }}>
          {phones.map((p, idx) => (
            <div key={idx} className="row">
              <input className="input" style={{ flex:1 }} value={p.number} onChange={e=>setPhone(idx, e.target.value)} placeholder="Ex.: (61) 99999-9999" />
              {phones.length>1 && (
                <button type="button" className="btn danger small" onClick={()=>removePhone(idx)}>Remover</button>
              )}
            </div>
          ))}
        </div>

        <hr className="hr" />

        <div className="row">
          <div className="field" style={{ flex:1 }}>
            <label className="label">Password</label>
            <input className="input" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
          </div>
          <div className="field" style={{ flex:1 }}>
            <label className="label">Confirm Password</label>
            <input className="input" type="password" value={confirm} onChange={e=>setConfirm(e.target.value)} />
          </div>
        </div>

        <div className="row" style={{ justifyContent:"flex-end", marginTop:6 }}>
          <button className="btn primary" disabled={busy} type="submit">Criar</button>
        </div>

        <div className="footerHint">
          Dica: se o usuário logado não tiver permissão, a API retornará erro de autorização (policy/role).
        </div>
      </form>
    </div>
  );
}
