import api from "./axios";
export async function getEmployees() { const { data } = await api.get("/employees"); return data; }
export async function createEmployee(payload) { const { data } = await api.post("/employees", payload); return data; }
