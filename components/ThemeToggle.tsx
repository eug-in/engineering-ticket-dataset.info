"use client";
import { useEffect, useState } from "react";
export default function ThemeToggle() {
  const [dark, setDark] = useState(false);
  useEffect(() => { const saved = localStorage.getItem("ticket-theme"); const enabled = saved ? saved === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches; setDark(enabled); document.documentElement.classList.toggle("dark", enabled); }, []);
  function toggle() { const next = !dark; setDark(next); document.documentElement.classList.toggle("dark", next); localStorage.setItem("ticket-theme", next ? "dark" : "light"); }
  return <button className="theme-toggle" type="button" onClick={toggle} aria-label={`Switch to ${dark ? "light" : "dark"} mode`} title={`Switch to ${dark ? "light" : "dark"} mode`}>{dark ? "☀" : "☾"}</button>;
}
