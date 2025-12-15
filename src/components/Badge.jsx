export default function Badge({ variant = "default", children }) {
  const cls = ["badge"];
  if (variant === "accent") cls.push("accent");
  if (variant === "ok") cls.push("ok");
  if (variant === "danger") cls.push("danger");
  return <span className={cls.join(" ")}>{children}</span>;
}
