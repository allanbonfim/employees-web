import Badge from "./Badge";
import { roleToLabel } from "../utils/roles";
function formatDate(v){ if(!v) return "-"; const d = new Date(v); if(Number.isNaN(d.getTime())) return `${v}`; return d.toLocaleDateString("pt-BR"); }
export default function EmployeeTable({ employees, loading }) {
  return (
    <div className="card pad">
      <div className="row" style={{ justifyContent: "space-between" }}>
        <div>
          <h2 style={{ margin: 0, fontSize: 16 }}>Funcionários</h2>
          <div className="footerHint">Lista retornada pela API</div>
        </div>
        {loading ? <Badge variant="accent">Carregando...</Badge> : <Badge variant="ok">{employees.length} itens</Badge>}
      </div>
      <hr className="hr" />
      <div className="tableWrap">
        <table>
          <thead>
            <tr>
              <th>Nome</th><th>Email</th><th>Documento</th><th>Nascimento</th><th>Role</th><th>Manager</th><th>Telefones</th>
            </tr>
          </thead>
          <tbody>
            {employees.map(e => (
              <tr key={e.id}>
                <td><div style={{ fontWeight: 700 }}>{e.firstName} {e.lastName}</div><small>ID: {e.id}</small></td>
                <td>{e.email}</td>
                <td>{e.documentNumber ?? "-"}</td>
                <td>{formatDate(e.birthDate)}</td>
                <td><Badge variant="accent">{roleToLabel(e.role)}</Badge></td>
                <td>{e.managerId ? <small>{e.managerId}</small> : <small>-</small>}</td>
                <td>
                  {Array.isArray(e.phones) && e.phones.length>0 ? (
                    <div style={{ display:"flex", flexDirection:"column", gap:4 }}>
                      {e.phones.map((p, idx) => <small key={idx}>{p.number}</small>)}
                    </div>
                  ) : <small>-</small>}
                </td>
              </tr>
            ))}
            {employees.length===0 && !loading && <tr><td colSpan={7}><small>Nenhum funcionário encontrado.</small></td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
