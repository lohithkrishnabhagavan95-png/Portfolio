"use client";

export function ThemeToggle() {
  const toggle = () => {
    const root = document.documentElement;
    const next = getComputedStyle(root).getPropertyValue("--mode").trim() === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch { /* storage blocked: theme still applies for this visit */ }
  };
  return <button className="toggle" type="button" onClick={toggle}>Theme</button>;
}
