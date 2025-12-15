import { AuthProvider, useAuth } from "./auth/AuthContext";
import Login from "./pages/Login";
import Employees from "./pages/Employees";
function Router(){ const { isAuthenticated } = useAuth(); return isAuthenticated ? <Employees/> : <Login/>; }
export default function App(){ return (<AuthProvider><Router/></AuthProvider>); }
