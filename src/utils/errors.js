export function getProblemDetailsMessage(err) {
  const res = err?.response;
  if (!res) return "Falha de rede. Verifique se a API está rodando e se o CORS está habilitado.";
  const data = res.data;
  if (typeof data === "string") return data;
  const title = data?.title;
  const detail = data?.detail;
  const errors = data?.errors;
  if (errors && typeof errors === "object") {
    const firstKey = Object.keys(errors)[0];
    const firstMsg = Array.isArray(errors[firstKey]) ? errors[firstKey][0] : `${errors[firstKey]}`;
    return firstMsg || title || detail || `Erro ${res.status}`;
  }
  return detail || title || `Erro ${res.status}`;
}
