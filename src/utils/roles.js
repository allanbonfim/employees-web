export const EmployeeRole = { Employee: 0, Leader: 1, Director: 2 };
export const RoleLabels = { 0: "Employee", 1: "Leader", 2: "Director" };
export function roleToLabel(role) { if (typeof role === "string") return role; return RoleLabels[role] ?? `${role}`; }
